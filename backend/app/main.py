from fastapi import FastAPI
from app.api import health

app = FastAPI(title="TransitMind API")
app.include_router(health.router)