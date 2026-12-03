import secrets
from datetime import datetime, timedelta, timezone

from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from passlib.context import CryptContext

from core.config import settings

pwd_context = CryptContext(schemes=["argon2"], deprecated="auto")
admin_oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/admin/login")


def authenticate_admin(username: str, password: str) -> bool:
    username_ok = secrets.compare_digest(username, settings.ADMIN_USERNAME)
    password_ok = pwd_context.verify(password, settings.ADMIN_PASSWORD_HASH)
    return username_ok and password_ok


def create_admin_token() -> str:
    expire = datetime.now(timezone.utc) + timedelta(
        minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES
    )
    payload = {"sub": settings.ADMIN_USERNAME, "exp": expire}
    return jwt.encode(payload, settings.SECRET_KEY, algorithm=settings.ALGORITHM)


def verify_admin(token: str = Depends(admin_oauth2_scheme)) -> None:
    credentials_error = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid or expired token",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(
            token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM]
        )
    except JWTError:
        raise credentials_error
    if payload.get("sub") != settings.ADMIN_USERNAME:
        raise credentials_error