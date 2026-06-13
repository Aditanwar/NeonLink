from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings

app = FastAPI(
    title=settings.PROJECT_NAME,
    version="1.0.0",
    description="Production-grade URL shortening platform - Phase 1 Skeleton"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/", tags=["System"])
def read_root():
    return {
        "status": "healthy",
        "service": settings.PROJECT_NAME,
        "phase": "Phase 1: Environment Setup & Architecture Design"
    }
