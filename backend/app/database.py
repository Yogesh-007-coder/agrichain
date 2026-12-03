from pathlib import Path

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

from app.config import BACKEND_ROOT, DATABASE_URL


class Base(DeclarativeBase):
    pass


def _database_url() -> str:
    if DATABASE_URL.startswith("sqlite:///") and not DATABASE_URL.startswith(
        "sqlite:////"
    ):
        relative_path = DATABASE_URL.removeprefix("sqlite:///")
        db_path = Path(relative_path)
        if not db_path.is_absolute():
            db_path = BACKEND_ROOT / db_path
        db_path.parent.mkdir(parents=True, exist_ok=True)
        return f"sqlite:///{db_path.as_posix()}"
    return DATABASE_URL


engine = create_engine(
    _database_url(),
    connect_args={"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {},
)
SessionLocal = sessionmaker(bind=engine, autoflush=False, expire_on_commit=False)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
