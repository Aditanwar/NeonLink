from pydantic import BaseModel, Field
from datetime import datetime
from typing import List, Optional

class URLCreate(BaseModel):
    original_url: str = Field(..., description="The original destination URL to shorten")
    custom_code: Optional[str] = Field(
        None, 
        max_length=50, 
        pattern=r"^[a-zA-Z0-9_-]*$", 
        description="Optional custom slug (letters, numbers, hyphens, underscores)"
    )

class URLResponse(BaseModel):
    id: int
    original_url: str
    short_code: str
    short_url: str
    click_count: int
    created_at: datetime

    class Config:
        from_attributes = True

class DailyClick(BaseModel):
    date: str
    clicks: int

class DeviceStats(BaseModel):
    device: str
    clicks: int

class ReferrerStats(BaseModel):
    referrer: str
    clicks: int

class CountryStats(BaseModel):
    country: str
    clicks: int

class AnalyticsResponse(BaseModel):
    total_clicks: int
    clicks_over_time: List[DailyClick]
    clicks_by_device: List[DeviceStats]
    clicks_by_referrer: List[ReferrerStats]
    clicks_by_country: List[CountryStats]
