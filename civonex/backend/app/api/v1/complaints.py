from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.schemas.complaint import ComplaintList, Complaint, ComplaintCreate
from app.models.complaint import Complaint as ComplaintModel

router = APIRouter(prefix="/api/v1/complaints", tags=["complaints"])

@router.get("", response_model=ComplaintList)
def get_complaints(page: int = 1, limit: int = 10, db: Session = Depends(get_db)):
    complaints = db.query(ComplaintModel).offset((page - 1) * limit).limit(limit).all()
    total = db.query(ComplaintModel).count()
    
    return {
        "complaints": complaints,
        "total": total,
        "page": page,
        "limit": limit,
    }

@router.get("/{id}", response_model=Complaint)
def get_complaint(id: str, db: Session = Depends(get_db)):
    complaint = db.query(ComplaintModel).filter(ComplaintModel.id == id).first()
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint not found")
    return complaint

@router.post("", response_model=Complaint)
def create_complaint(
    complaint_data: ComplaintCreate,
    db: Session = Depends(get_db),
):
    import uuid
    new_complaint = ComplaintModel(
        id=str(uuid.uuid4()),
        **complaint_data.dict(),
        user_id="current_user_id",  # Should come from auth
    )
    db.add(new_complaint)
    db.commit()
    db.refresh(new_complaint)
    return new_complaint

@router.post("/{id}/like")
def like_complaint(id: str, db: Session = Depends(get_db)):
    complaint = db.query(ComplaintModel).filter(ComplaintModel.id == id).first()
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint not found")
    
    complaint.likes_count += 1
    db.commit()
    return {"status": "liked", "likes_count": complaint.likes_count}

@router.delete("/{id}/like")
def unlike_complaint(id: str, db: Session = Depends(get_db)):
    complaint = db.query(ComplaintModel).filter(ComplaintModel.id == id).first()
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint not found")
    
    if complaint.likes_count > 0:
        complaint.likes_count -= 1
    db.commit()
    return {"status": "unliked", "likes_count": complaint.likes_count}
