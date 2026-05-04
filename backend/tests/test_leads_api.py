"""Backend tests for Leo Fitness Centre API - health + leads CRUD."""
import os
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')
if not BASE_URL:
    # fallback: read frontend/.env
    try:
        with open('/app/frontend/.env') as f:
            for line in f:
                if line.startswith('REACT_APP_BACKEND_URL='):
                    BASE_URL = line.split('=', 1)[1].strip().rstrip('/')
                    break
    except Exception:
        pass

API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Health ----------
class TestHealth:
    def test_root_returns_200_with_message(self, client):
        r = client.get(f"{API}/", timeout=20)
        assert r.status_code == 200
        data = r.json()
        assert "message" in data
        assert isinstance(data["message"], str) and len(data["message"]) > 0


# ---------- Leads CRUD ----------
class TestLeads:
    def test_create_lead_valid_payload_returns_201(self, client):
        payload = {
            "name": "TEST_John Doe",
            "phone": "+919999900011",
            "email": "test_john@example.com",
            "goal": "weight-loss",
            "message": "TEST_ I want to join"
        }
        r = client.post(f"{API}/leads", json=payload, timeout=20)
        assert r.status_code == 201, r.text
        data = r.json()
        assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
        assert data["name"] == payload["name"]
        assert data["phone"] == payload["phone"]
        assert data["email"] == payload["email"]
        assert data["goal"] == payload["goal"]
        assert "_id" not in data
        assert "created_at" in data

    def test_create_lead_missing_name_returns_422(self, client):
        r = client.post(f"{API}/leads", json={"phone": "+919999900022"}, timeout=20)
        assert r.status_code == 422

    def test_create_lead_missing_phone_returns_422(self, client):
        r = client.post(f"{API}/leads", json={"name": "TEST_NoPhone"}, timeout=20)
        assert r.status_code == 422

    def test_create_lead_short_name_returns_422(self, client):
        r = client.post(f"{API}/leads", json={"name": "A", "phone": "+919999900033"}, timeout=20)
        assert r.status_code == 422

    def test_list_leads_returns_list_without_underscore_id(self, client):
        # Ensure there's at least one lead
        client.post(f"{API}/leads", json={
            "name": "TEST_ListProbe",
            "phone": "+919999900044"
        }, timeout=20)
        r = client.get(f"{API}/leads", timeout=20)
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) >= 1
        for lead in data:
            assert "_id" not in lead
            assert "id" in lead
            assert "name" in lead
            assert "phone" in lead

    def test_create_lead_persists_and_appears_in_list(self, client):
        unique_phone = "+91999990" + str(os.getpid())[-5:].zfill(5)
        create = client.post(f"{API}/leads", json={
            "name": "TEST_PersistCheck",
            "phone": unique_phone,
            "goal": "strength"
        }, timeout=20)
        assert create.status_code == 201
        created_id = create.json()["id"]

        listed = client.get(f"{API}/leads?limit=200", timeout=20)
        assert listed.status_code == 200
        ids = [d["id"] for d in listed.json()]
        assert created_id in ids
