from fastapi import APIRouter

router = APIRouter(
    prefix="/alerts",
    tags=["Alerts"]
)


@router.get("")
def get_alerts():
    return [
        {
            "id": 1,
            "message": "Track Intrusion Detected",
            "risk": "HIGH"
        },
        {
            "id": 2,
            "message": "Passenger Near Edge",
            "risk": "MEDIUM"
        }
    ]