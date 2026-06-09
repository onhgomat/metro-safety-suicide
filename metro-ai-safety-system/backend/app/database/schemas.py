from pydantic import BaseModel


class IncidentCreate(BaseModel):
    station: str
    risk: str
    status: str
    timestamp: str


class IncidentResponse(IncidentCreate):
    id: int

    class Config:
        from_attributes = True