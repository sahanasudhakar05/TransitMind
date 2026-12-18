from fastapi import APIRouter
from fastapi import APIRouter, HTTPException
from app.database import session
router = APIRouter(prefix="/api/health", tags=["health"])


@router.get("")
def health():
    return {"status": "ok"}

@router.get("/db")
def database_health():
    try:
        session.ping()
    except Exception as exc:
        print("Database error:", type(exc).__name__)
        raise HTTPException(503, "Could not connect to the database")
    return {"status": "ok"}