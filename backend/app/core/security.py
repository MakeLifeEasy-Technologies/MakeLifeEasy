from collections.abc import Callable
from enum import StrEnum
from typing import Annotated
from uuid import UUID

import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel, ConfigDict, ValidationError

from app.core.config import settings


class Role(StrEnum):
    SUPERADMIN = "superadmin"
    ADMIN = "admin"
    USER = "user"
    SELLER = "seller"
    PATRON = "patron"


class Principal(BaseModel):
    model_config = ConfigDict(frozen=True)

    user_id: UUID
    role: Role


bearer_scheme = HTTPBearer(auto_error=True)


def get_current_principal(
    credentials: Annotated[HTTPAuthorizationCredentials, Depends(bearer_scheme)],
) -> Principal:
    """Decode and validate a signed access token before protected API work."""
    try:
        payload = jwt.decode(
            credentials.credentials,
            settings.jwt_secret.get_secret_value(),
            algorithms=["HS256"],
            options={"require": ["sub", "exp", "role"]},
        )
        return Principal(user_id=payload["sub"], role=payload["role"])
    except (jwt.InvalidTokenError, KeyError, ValidationError) as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired access token",
            headers={"WWW-Authenticate": "Bearer"},
        ) from exc


def require_roles(*allowed_roles: Role) -> Callable[..., Principal]:
    """Build a FastAPI dependency that enforces server-side role authorization."""
    allowed = frozenset(allowed_roles)

    def dependency(principal: Annotated[Principal, Depends(get_current_principal)]) -> Principal:
        if principal.role not in allowed:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Your account is not permitted to perform this action",
            )
        return principal

    return dependency
