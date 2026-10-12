from pathlib import Path
from typing import Literal

from pydantic import SecretStr, field_validator, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "MakeLifeEasy API"
    app_env: Literal["development", "test", "staging", "production"] = "development"
    api_v1_prefix: str = "/api/v1"
    cors_origins: list[str] = ["http://localhost:3000"]
    database_url: str = "postgresql+asyncpg://makelifeeasy:makelifeeasy@localhost:5432/makelifeeasy"
    jwt_secret: SecretStr = SecretStr("dev-only-change-this-secret-before-deployment")
    access_token_expire_minutes: int = 30
    storage_endpoint_url: str | None = None
    storage_region: str = "us-east-1"
    storage_bucket: str = "makelifeeasy-private"
    storage_access_key_id: str | None = None
    storage_secret_access_key: SecretStr | None = None
    storage_presigned_url_ttl_seconds: int = 300
    stripe_secret_key: SecretStr | None = None
    stripe_webhook_secret: SecretStr | None = None
    stripe_patron_price_id: str | None = None
    log_level: str = "INFO"

    model_config = SettingsConfigDict(
        env_file=Path(__file__).resolve().parents[3] / ".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    @field_validator("jwt_secret")
    @classmethod
    def validate_jwt_secret_length(cls, value: SecretStr) -> SecretStr:
        if len(value.get_secret_value()) < 32:
            raise ValueError("JWT_SECRET must contain at least 32 characters")
        return value

    @field_validator("access_token_expire_minutes")
    @classmethod
    def validate_access_token_expiry(cls, value: int) -> int:
        if value < 1:
            raise ValueError("ACCESS_TOKEN_EXPIRE_MINUTES must be positive")
        return value

    @model_validator(mode="after")
    def validate_production_secrets(self) -> "Settings":
        if self.app_env == "production" and self.jwt_secret.get_secret_value().startswith("dev-"):
            raise ValueError("A unique JWT_SECRET must be configured in production")
        return self


settings = Settings()
