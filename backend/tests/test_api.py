import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.main import app
from app.database import Base, get_db
from app import database as app_database
from app import analytics as app_analytics
from app import cache as app_cache
from app.models import URL, Click

# Mock Redis client to prevent network timeouts during tests
app_cache.redis_client = None

# SQLite in-memory database configuration for testing
SQLALCHEMY_DATABASE_URL = "sqlite:///:memory:"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

@pytest.fixture(scope="function")
def db_session():
    # Set up tables
    Base.metadata.create_all(bind=engine)
    session = TestingSessionLocal()
    try:
        yield session
    finally:
        session.close()
        # Clean up database structure
        Base.metadata.drop_all(bind=engine)

@pytest.fixture(scope="function")
def client(db_session):
    def override_get_db():
        try:
            yield db_session
        finally:
            pass
    app.dependency_overrides[get_db] = override_get_db
    
    # Patch SessionLocal so background tasks use the in-memory SQLite database
    old_db_session_local = app_database.SessionLocal
    old_analytics_session_local = app_analytics.SessionLocal
    app_database.SessionLocal = TestingSessionLocal
    app_analytics.SessionLocal = TestingSessionLocal
    
    with TestClient(app) as test_client:
        yield test_client
        
    app.dependency_overrides.clear()
    app_database.SessionLocal = old_db_session_local
    app_analytics.SessionLocal = old_analytics_session_local

def test_health_check(client):
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"

def test_shorten_url_auto(client):
    response = client.post("/shorten", json={"original_url": "https://google.com"})
    assert response.status_code == 200
    data = response.json()
    assert "short_code" in data
    assert len(data["short_code"]) == 6
    assert data["original_url"] == "https://google.com"
    assert "short_url" in data

def test_shorten_url_custom(client):
    response = client.post(
        "/shorten", 
        json={"original_url": "https://github.com", "custom_code": "git-hub"}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["short_code"] == "git-hub"
    assert data["original_url"] == "https://github.com"

def test_shorten_url_duplicate(client):
    # Shorten first time
    response = client.post(
        "/shorten", 
        json={"original_url": "https://github.com", "custom_code": "git-hub"}
    )
    assert response.status_code == 200

    # Shorten second time with same custom code
    response2 = client.post(
        "/shorten", 
        json={"original_url": "https://google.com", "custom_code": "git-hub"}
    )
    assert response2.status_code == 400
    assert response2.json()["detail"] == "Custom short code already in use."

def test_redirect_to_url(client):
    # Shorten url
    res = client.post("/shorten", json={"original_url": "https://news.ycombinator.com"})
    assert res.status_code == 200
    short_code = res.json()["short_code"]

    # Redirect to it (follow_redirects=False to inspect the 307 header)
    redirect_res = client.get(f"/{short_code}", follow_redirects=False)
    assert redirect_res.status_code == 307
    assert redirect_res.headers["location"] == "https://news.ycombinator.com"

def test_get_url_analytics(client):
    # Shorten url
    res = client.post(
        "/shorten", 
        json={"original_url": "https://reddit.com", "custom_code": "reddit"}
    )
    assert res.status_code == 200

    # Retrieve analytics
    analytics_res = client.get("/analytics/reddit")
    assert analytics_res.status_code == 200
    data = analytics_res.json()
    
    assert "total_clicks" in data
    assert "clicks_over_time" in data
    assert "clicks_by_device" in data
    assert "clicks_by_referrer" in data
    assert "clicks_by_country" in data
    assert data["total_clicks"] == 0
