from fastapi import APIRouter

router = APIRouter(prefix="/api/v1/admin", tags=["admin"])

@router.get("/analytics")
def get_analytics():
    return {
        "status": "ok",
        "data": {}
    }
