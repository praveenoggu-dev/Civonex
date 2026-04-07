from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.comment import Comment as CommentModel

router = APIRouter(tags=["comments"])

@router.get("/api/v1/complaints/{complaint_id}/comments")
def get_comments(complaint_id: str, db: Session = Depends(get_db)):
    comments = db.query(CommentModel).filter(CommentModel.complaint_id == complaint_id).all()
    return {"comments": comments}

@router.post("/api/v1/complaints/{complaint_id}/comments")
def add_comment(complaint_id: str, data: dict, db: Session = Depends(get_db)):
    import uuid
    comment = CommentModel(
        id=str(uuid.uuid4()),
        complaint_id=complaint_id,
        user_id="current_user_id",
        content=data.get("content"),
    )
    db.add(comment)
    db.commit()
    return {"status": "created", "comment": comment}
