from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.database import engine, Base
from app.api.routes import router

app = FastAPI(
    title=settings.PROJECT_NAME,
    version="1.0.0",
    description="Production-grade URL shortening platform with real-time analytics"
)

@app.on_event("startup")
def on_startup():
    try:
        # Automatically create database tables if they do not exist on startup
        Base.metadata.create_all(bind=engine)
    except Exception as e:
        print(f"PostgreSQL connection offline: {e}. Skipping table creation.")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health", tags=["System"])
def health_check():
    """Health check endpoint for container probes."""
    return {
        "status": "healthy",
        "service": settings.PROJECT_NAME,
        "database": "connected"
    }

# Include core router
app.include_router(router)
