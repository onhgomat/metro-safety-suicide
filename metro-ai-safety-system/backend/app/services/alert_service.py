from datetime import datetime


def generate_incident(station, risk):
    return {
        "station": station,
        "risk": risk,
        "status": "ACTIVE",
        "timestamp": str(datetime.now())
    }