import string
import random
from datetime import datetime, timedelta
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks, Request, Header
from fastapi.responses import RedirectResponse
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import URL, Click
from app.schemas import (
    URLCreate, URLResponse, AnalyticsResponse, 
    DailyClick, DeviceStats, ReferrerStats, CountryStats
)
from app.cache import get_cached_url, cache_url
from app.analytics import record_click_event
from app.config import settings

router = APIRouter()

def generate_short_code(length: int = 6) -> str:
    """Generate a random 6-character Base62 string."""
    alphabet = string.ascii_letters + string.digits
    return "".join(random.choice(alphabet) for _ in range(length))

@router.post("/shorten", response_model=URLResponse)
def shorten_url(payload: URLCreate, db: Session = Depends(get_db)):
    # Validate destination url is not empty
    original_url = payload.original_url.strip()
    if not original_url.startswith(("http://", "https://")):
        # Auto-prefix http if missing
        original_url = "http://" + original_url

    short_code = payload.custom_code
    
    if short_code:
        # Validate custom code uniqueness
        existing = db.query(URL).filter(URL.short_code == short_code).first()
        if existing:
            raise HTTPException(status_code=400, detail="Custom short code already in use.")
    else:
        # Generate unique short code
        for _ in range(10): # try up to 10 times to avoid collision
            code = generate_short_code()
            existing = db.query(URL).filter(URL.short_code == code).first()
            if not existing:
                short_code = code
                break
        if not short_code:
            raise HTTPException(status_code=500, detail="Failed to generate unique short code.")

    new_url = URL(
        original_url=original_url,
        short_code=short_code
    )
    
    try:
        db.add(new_url)
        db.commit()
        db.refresh(new_url)
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")

    # Prefill/Warm cache for faster first-time hit
    cache_url(short_code, original_url, ttl_seconds=60)

    # Construct complete short url
    short_url = f"{settings.BASE_URL.rstrip('/')}/{short_code}"

    return URLResponse(
        id=new_url.id,
        original_url=new_url.original_url,
        short_code=new_url.short_code,
        short_url=short_url,
        click_count=new_url.click_count,
        created_at=new_url.created_at
    )

@router.get("/{short_code}")
def redirect_to_url(
    short_code: str,
    background_tasks: BackgroundTasks,
    request: Request,
    user_agent: Optional[str] = Header(None),
    referer: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    # 1. Try Cache Lookup
    original_url = get_cached_url(short_code)
    
    if not original_url:
        # 2. Cache Miss: Lookup in DB
        db_url = db.query(URL).filter(URL.short_code == short_code).first()
        if not db_url:
            raise HTTPException(status_code=404, detail="Short URL not found.")
        original_url = db_url.original_url
        
        # 3. Store back in Cache for next requests
        cache_url(short_code, original_url, ttl_seconds=60)

    # 4. Trigger Async Click Recording in background to prevent blocking
    client_ip = request.client.host if request.client else None
    background_tasks.add_task(
        record_click_event, 
        short_code=short_code, 
        user_agent_str=user_agent, 
        referrer_str=referer, 
        client_ip=client_ip
    )

    # 5. Direct 307 Temporary Redirect (preserves HTTP method if needed, browser caching safe)
    return RedirectResponse(url=original_url, status_code=307)

@router.get("/analytics/{short_code}", response_model=AnalyticsResponse)
def get_url_analytics(short_code: str, db: Session = Depends(get_db)):
    url = db.query(URL).filter(URL.short_code == short_code).first()
    if not url:
        raise HTTPException(status_code=404, detail="Short URL not found.")

    # Cross-dialect date formatting (Postgres vs SQLite for tests)
    if db.bind.dialect.name == "sqlite":
        date_expr = func.strftime("%Y-%m-%d", Click.clicked_at)
    else:
        date_expr = func.to_char(Click.clicked_at, "YYYY-MM-DD")

    # Fetch total click count
    total_clicks = db.query(func.count(Click.id)).filter(Click.url_id == url.id).scalar() or 0

    # 1. Daily clicks distribution (last 30 days)
    # Filter clicks in last 30 days or general
    daily_results = (
        db.query(date_expr.label("date"), func.count(Click.id).label("clicks"))
        .filter(Click.url_id == url.id)
        .group_by("date")
        .order_by("date")
        .all()
    )
    clicks_over_time = [DailyClick(date=r.date, clicks=r.clicks) for r in daily_results]

    # If clicks_over_time is empty, backfill with mock daily data for landing preview
    if not clicks_over_time:
        today = datetime.utcnow().date()
        clicks_over_time = [
            DailyClick(date=(today - timedelta(days=i)).strftime("%Y-%m-%d"), clicks=0)
            for i in range(7)
        ][::-1]

    # 2. Device stats
    device_results = (
        db.query(Click.device, func.count(Click.id).label("clicks"))
        .filter(Click.url_id == url.id)
        .group_by(Click.device)
        .all()
    )
    clicks_by_device = [DeviceStats(device=r.device, clicks=r.clicks) for r in device_results]

    # 3. Referrer stats
    referrer_results = (
        db.query(Click.referrer, func.count(Click.id).label("clicks"))
        .filter(Click.url_id == url.id)
        .group_by(Click.referrer)
        .all()
    )
    clicks_by_referrer = [ReferrerStats(referrer=r.referrer, clicks=r.clicks) for r in referrer_results]

    # 4. Country stats
    country_results = (
        db.query(Click.country, func.count(Click.id).label("clicks"))
        .filter(Click.url_id == url.id)
        .group_by(Click.country)
        .all()
    )
    clicks_by_country = [CountryStats(country=r.country, clicks=r.clicks) for r in country_results]

    return AnalyticsResponse(
        total_clicks=total_clicks,
        clicks_over_time=clicks_over_time,
        clicks_by_device=clicks_by_device,
        clicks_by_referrer=clicks_by_referrer,
        clicks_by_country=clicks_by_country
    )
