from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="Leo Fitness Centre API")
api_router = APIRouter(prefix="/api")


# ---------- Models ----------

class Lead(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    goal: Optional[str] = None  # weight-loss, strength, cardio, personal-training, general
    message: Optional[str] = None
    source: str = "landing-page"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class LeadCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=80)
    phone: str = Field(..., min_length=7, max_length=20)
    email: Optional[str] = Field(default=None, max_length=120)
    goal: Optional[str] = Field(default=None, max_length=40)
    message: Optional[str] = Field(default=None, max_length=600)


class LeadResponse(BaseModel):
    id: str
    name: str
    phone: str
    email: Optional[str] = None
    goal: Optional[str] = None
    message: Optional[str] = None
    created_at: datetime


# ---------- Routes ----------

@api_router.get("/")
async def root():
    return {"message": "Leo Fitness Centre API is running"}


@api_router.get("/health")
async def health():
    return {"status": "ok", "service": "leo-fitness-centre"}


@api_router.post("/leads", response_model=LeadResponse, status_code=201)
async def create_lead(payload: LeadCreate):
    phone = payload.phone.strip()
    if not phone:
        raise HTTPException(status_code=400, detail="Phone is required")

    lead = Lead(
        name=payload.name.strip(),
        phone=phone,
        email=(payload.email or "").strip() or None,
        goal=(payload.goal or "").strip() or None,
        message=(payload.message or "").strip() or None,
    )

    doc = lead.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.leads.insert_one(doc)

    return LeadResponse(
        id=lead.id,
        name=lead.name,
        phone=lead.phone,
        email=lead.email,
        goal=lead.goal,
        message=lead.message,
        created_at=lead.created_at,
    )


@api_router.get("/leads", response_model=List[LeadResponse])
async def list_leads(limit: int = 100):
    docs = await db.leads.find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
    out: List[LeadResponse] = []
    for d in docs:
        ts = d.get("created_at")
        if isinstance(ts, str):
            try:
                ts = datetime.fromisoformat(ts)
            except ValueError:
                ts = datetime.now(timezone.utc)
        out.append(LeadResponse(
            id=d["id"],
            name=d["name"],
            phone=d["phone"],
            email=d.get("email"),
            goal=d.get("goal"),
            message=d.get("message"),
            created_at=ts,
        ))
    return out


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
