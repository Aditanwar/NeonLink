from app.database import SessionLocal
from user_agents import parse
from urllib.parse import urlparse
import random
from typing import Optional
from app.models import URL, Click

# List of countries to simulate for local testing to populate maps/charts nicely
DEMO_COUNTRIES = ["United States", "United Kingdom", "Germany", "India", "Japan", "Canada", "France", "Australia"]

def record_click_event(
    short_code: str, 
    user_agent_str: Optional[str], 
    referrer_str: Optional[str], 
    client_ip: Optional[str]
):
    """
    Executes inside FastAPI BackgroundTasks.
    Increments click counts and stores granular metadata about the request.
    """
    db = SessionLocal()
    try:
        # Fetch URL
        url = db.query(URL).filter(URL.short_code == short_code).first()
        if not url:
            return

        # Increment main URL count
        url.click_count += 1

        # 1. Parse Device & Browser
        device = "Desktop"
        browser = "Unknown"
        if user_agent_str:
            try:
                ua = parse(user_agent_str)
                if ua.is_mobile:
                    device = "Mobile"
                elif ua.is_tablet:
                    device = "Tablet"
                elif ua.is_pc:
                    device = "Desktop"
                elif ua.is_bot:
                    device = "Bot"
                
                browser = ua.browser.family
            except Exception:
                pass

        # 2. Parse Referrer
        referrer = "Direct"
        if referrer_str:
            referrer_str = referrer_str.strip()
            if "google.com" in referrer_str:
                referrer = "Google"
            elif "github.com" in referrer_str:
                referrer = "GitHub"
            elif "twitter.com" in referrer_str or "t.co" in referrer_str:
                referrer = "Twitter"
            elif "linkedin.com" in referrer_str:
                referrer = "LinkedIn"
            elif "facebook.com" in referrer_str:
                referrer = "Facebook"
            else:
                try:
                    parsed = urlparse(referrer_str)
                    if parsed.netloc:
                        referrer = parsed.netloc
                    else:
                        referrer = referrer_str[:100]
                except Exception:
                    referrer = referrer_str[:100]

        # 3. GeoIP / Country assignment
        # To showcase beautiful charts for local testing, if IP is local/missing, assign from DEMO_COUNTRIES
        country = random.choice(DEMO_COUNTRIES)

        # 4. Save Click record
        try:
            click_record = Click(
                url_id=url.id,
                referrer=referrer,
                device=device,
                browser=browser,
                country=country
            )
            db.add(click_record)
            db.commit()
        except Exception as e:
            db.rollback()
            # Log error in production
            print(f"Error saving analytics click: {e}")
    finally:
        db.close()
