from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.core.database import get_db
from app.models.complaint import Complaint

router = APIRouter(prefix="/api/v1/dashboard", tags=["dashboard"])

@router.get("/stats")
def get_dashboard_stats(db: Session = Depends(get_db)):
    total = db.query(func.count(Complaint.id)).scalar()
    open_count = db.query(func.count(Complaint.id)).filter(Complaint.status == "open").scalar()
    in_progress = db.query(func.count(Complaint.id)).filter(Complaint.status == "in_progress").scalar()
    resolved = db.query(func.count(Complaint.id)).filter(Complaint.status == "resolved").scalar()
    
    return {
        "total_complaints": total or 0,
        "open_complaints": open_count or 0,
        "in_progress_complaints": in_progress or 0,
        "resolved_complaints": resolved or 0,
        "average_resolution_time_days": 5,
        "most_common_category": "infrastructure",
        "total_citizens": 1000,
        "satisfaction_rate": 78,
    }
