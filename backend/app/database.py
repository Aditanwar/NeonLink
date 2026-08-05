from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from app.config import settings

# Attempt to connect to PostgreSQL; fallback to SQLite if connection fails
try:
    engine = create_engine(settings.DATABASE_URL, connect_args={"connect_timeout": 3})
    # Test connection
    with engine.connect() as connection:
        pass
    print("Database connection to PostgreSQL successful.")
except Exception as e:
    print(f"Failed to connect to PostgreSQL: {e}")
    print("Falling back to local SQLite database (sqlite:///./neonlink.db)...")
    engine = create_engine(
        "sqlite:///./neonlink.db",
        connect_args={"check_same_thread": False}
    )

# Create session maker
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Declarative Base
Base = declarative_base()

# Dependency to get db session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
