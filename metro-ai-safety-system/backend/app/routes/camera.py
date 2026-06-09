import cv2

from ultralytics import YOLO

from fastapi import APIRouter
from fastapi.responses import StreamingResponse

router = APIRouter(
    prefix="/camera",
    tags=["Camera"]
)

model = YOLO("yolov8n.pt")

camera = cv2.VideoCapture(0, cv2.CAP_DSHOW)


def generate_frames():
    while True:
        success, frame = camera.read()

        if not success:
            break

        results = model(frame)

        annotated_frame = results[0].plot()

        ret, buffer = cv2.imencode(".jpg", annotated_frame)

        frame = buffer.tobytes()

        yield (
            b'--frame\r\n'
            b'Content-Type: image/jpeg\r\n\r\n' +
            frame +
            b'\r\n'
        )


@router.get("/feed")
def video_feed():
    return StreamingResponse(
        generate_frames(),
        media_type="multipart/x-mixed-replace; boundary=frame"
    )