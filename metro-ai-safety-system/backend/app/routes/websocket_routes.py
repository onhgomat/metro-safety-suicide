from fastapi import APIRouter
from fastapi import WebSocket
from fastapi import WebSocketDisconnect

router = APIRouter()

connected_clients = []


@router.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()

    connected_clients.append(websocket)

    try:
        while True:
            data = await websocket.receive_text()

            for client in connected_clients:
                await client.send_text(
                    f"Metro Alert: {data}"
                )

    except WebSocketDisconnect:
        connected_clients.remove(websocket)