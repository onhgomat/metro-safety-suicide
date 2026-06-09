from fastapi import APIRouter, WebSocket

router = APIRouter(
    prefix="/ws",
    tags=["WebSocket"]
)

@router.websocket("/live")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()

    while True:
        await websocket.send_text("Metro AI Live Alert")