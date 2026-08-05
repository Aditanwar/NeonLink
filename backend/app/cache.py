import redis
from typing import Optional
import logging
from app.config import settings

logger = logging.getLogger(__name__)

# Resilient Redis initialization
try:
    redis_client = redis.Redis(
        host=settings.REDIS_HOST,
        port=settings.REDIS_PORT,
        decode_responses=True,
        socket_timeout=1.0,
        socket_connect_timeout=1.0
    )
except Exception as e:
    logger.error(f"Failed to initialize Redis connection: {e}")
    redis_client = None

def get_cached_url(short_code: str) -> Optional[str]:
    """Retrieve original URL from Redis cache."""
    if redis_client is None:
        return None
    try:
        return redis_client.get(f"url:{short_code}")
    except Exception as e:
        logger.error(f"Redis get error: {e}")
        return None

def cache_url(short_code: str, original_url: str, ttl_seconds: int = 60) -> bool:
    """Store short_code -> original_url in Redis cache with a TTL."""
    if redis_client is None:
        return False
    try:
        redis_client.setex(f"url:{short_code}", ttl_seconds, original_url)
        return True
    except Exception as e:
        logger.error(f"Redis set error: {e}")
        return False
