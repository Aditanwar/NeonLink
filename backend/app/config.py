from typing import List
from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import Field

class Settings(BaseSettings):
    PROJECT_NAME: str = "NeonLink"
    DATABASE_URL: str = Field(
        default="postgresql://postgres:postgres@localhost:5432/neonlink",
        validation_alias="DATABASE_URL"
    )
    REDIS_HOST: str = "localhost"
    REDIS_PORT: int = 6379
    BASE_URL: str = "http://localhost:8000"
    CORS_ORIGINS: List[str] = ["http://localhost:3000", "http://127.0.0.1:3000"]

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

settings = Settings()
