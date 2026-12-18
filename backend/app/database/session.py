from functools import lru_cache
from sqlalchemy import Engine, create_engine, text
from app.config import settings


@lru_cache
def get_engine() -> Engine:
    url = settings.database_url.replace("postgresql://", "postgresql+psycopg://", 1)
    return create_engine(
        url,
        pool_pre_ping=True,
        connect_args={"sslmode": "require", "connect_timeout": 5},
    )


def ping() -> None:
    with get_engine().connect() as conn:
        conn.execute(text("SELECT 1"))