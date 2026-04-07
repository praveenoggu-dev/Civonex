from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db

router = APIRouter(prefix="/api/v1/profile", tags=["profile"])

@router.get("")
def get_profile(db: Session = Depends(get_db)):
    return {
        "id": "user_id",
        "email": "user@example.com",
        "full_name": "User Name",
        "phone": None,
        "complaints_count": 5,
        "total_likes_received": 42,
    }

@router.put("")
def update_profile(data: dict, db: Session = Depends(get_db)):
    return {"status": "updated"}
