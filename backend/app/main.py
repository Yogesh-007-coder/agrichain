from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.orm import Session
from starlette.responses import Response

from app.adapters.factory import create_adapters
from app.config import CORS_ORIGINS, DEMO_MODE
from app.database import get_db
from app.models import Batch, User

app = FastAPI(title="AgriChain API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class LoginRequest(BaseModel):
    user_id: int = Field(gt=0)


@app.get("/api/health")
def health():
    return {"status": "ok", "demo_mode": DEMO_MODE}


@app.get("/api/config")
def public_config():
    return {"demo_mode": DEMO_MODE}


@app.get("/api/auth/users")
def list_login_users(db: Session = Depends(get_db)):
    users = db.scalars(select(User).order_by(User.role, User.name)).all()
    return [
        {
            "id": user.id,
            "name": user.name,
            "role": user.role,
            "village": user.village,
            "verified": user.verified,
            "trust_score": user.trust_score,
        }
        for user in users
    ]


@app.post("/api/auth/login")
def demo_login(request: LoginRequest, db: Session = Depends(get_db)):
    user = db.get(User, request.user_id)
    if user is None:
        raise HTTPException(status_code=404, detail="Demo user not found.")
    result = create_adapters().auth.login(user.role, user.id, user.name)
    return {
        "user_id": result.user_id,
        "role": result.role,
        "display_name": result.display_name,
        "access_token": result.access_token,
        "is_demo": result.is_demo,
    }


@app.get("/api/prices")
def list_prices():
    return {
        "is_demo": DEMO_MODE,
        "items": [price.__dict__ for price in create_adapters().prices.get_prices()],
    }


@app.get("/api/adapters/status")
def adapter_status():
    mode = "demo" if DEMO_MODE else "real"
    return {
        "mode": mode,
        "is_demo": DEMO_MODE,
        "adapters": {
            name: mode
            for name in ("auth", "payments", "prices", "weather", "notifications", "grading")
        },
    }


@app.get("/api/batches/{public_id}/qr")
def batch_qr(public_id: str, db: Session = Depends(get_db)):
    batch = db.scalar(select(Batch).where(Batch.public_id == public_id))
    if batch is None:
        raise HTTPException(status_code=404, detail="Batch not found.")

    import qrcode
    from io import BytesIO

    image = qrcode.make(batch.qr_payload)
    image_bytes = BytesIO()
    image.save(image_bytes, format="PNG")
    return Response(content=image_bytes.getvalue(), media_type="image/png")
