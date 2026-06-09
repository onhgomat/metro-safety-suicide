from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.camera import router as camera_router
from app.routes.sockets import router as socket_router
from app.database.database import Base, engine

from app.routes.incidents import router as incident_router
from app.routes.alerts import router as alert_router
from app.routes.analytics import router as analytics_router
from app.routes.health import router as health_router

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Metro AI Safety System",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(incident_router)
app.include_router(alert_router)
app.include_router(analytics_router)
app.include_router(health_router)
app.include_router(camera_router)
app.include_router(socket_router)


@app.get("/")
def home():
    return {
        "message": "Metro AI Safety Backend Running"
    }