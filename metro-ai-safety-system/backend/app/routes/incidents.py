from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.database.database import get_db
from app.database.models import Incident
from app.database.schemas import IncidentCreate

router = APIRouter(
    prefix="/incidents",
    tags=["Incidents"]
)


@router.get("")
def get_incidents(db: Session = Depends(get_db)):
    incidents = db.query(Incident).all()

    return incidents


@router.post("")
def create_incident(
    incident: IncidentCreate,
    db: Session = Depends(get_db)
):
    new_incident = Incident(
        station=incident.station,
        risk=incident.risk,
        status=incident.status,
        timestamp=incident.timestamp
    )

    db.add(new_incident)
    db.commit()
    db.refresh(new_incident)

    return new_incident