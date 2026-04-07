from pydantic import BaseModel
from datetime import datetime

class AIRequest(BaseModel):
    text: str
    complaint_id: str

class UrgencyScore(BaseModel):
    complaint_id: str
    score: float  # 0-1
    category: str
    reasoning: str

class DuplicateDetection(BaseModel):
    complaint_id: str
    similar_complaints: list
    confidence: float

class AIResponse(BaseModel):
    urgency_score: float
    suggested_category: str
    is_duplicate: bool
    duplicate_of: str | None
