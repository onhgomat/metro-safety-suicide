from fastapi import APIRouter

router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"]
)


@router.get("")
def analytics():
    return {
        "total_incidents": 12,
        "high_risk": 5,
        "medium_risk": 4,
        "low_risk": 3
    }