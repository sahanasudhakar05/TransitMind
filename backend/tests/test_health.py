from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_api_is_up():
    assert client.get("/api/health").json() == {"status": "ok"}