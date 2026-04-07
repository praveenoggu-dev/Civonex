from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class CommentCreate(BaseModel):
    content: str

class Comment(BaseModel):
    id: str
    complaint_id: str
    user_id: str
    content: str
    author_name: str
    created_at: datetime

    class Config:
        from_attributes = True

class ComplaintBase(BaseModel):
    title: str
    description: str
    category: str
    location: Optional[str] = None

class ComplaintCreate(ComplaintBase):
    pass

class ComplaintUpdate(BaseModel):
    status: Optional[str] = None
    response: Optional[str] = None

class Complaint(ComplaintBase):
    id: str
    status: str
    user_id: str
    author_name: str
    likes_count: int
    comments_count: int
    is_liked: bool = False
    created_at: datetime
    updated_at: datetime
    response: Optional[str] = None

    class Config:
        from_attributes = True

class ComplaintList(BaseModel):
    complaints: List[Complaint]
    total: int
    page: int
    limit: int

class ComplaintDetail(Complaint):
    pass
