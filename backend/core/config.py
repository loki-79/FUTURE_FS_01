# core/config.py
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    MONGO_URI: str = "mongodb://localhost:27017"
    DB_NAME: str = "leadcrm"
    JWT_SECRET: str = "changeme"
    JWT_EXPIRE_HOURS: int = 168
    ADMIN_EMAIL: str = "admin@leadcrm.com"
    ADMIN_PASSWORD: str = "Admin@123"

    class Config:
        env_file = ".env"

settings = Settings()
