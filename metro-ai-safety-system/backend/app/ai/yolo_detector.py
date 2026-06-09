from ultralytics import YOLO
import cv2

model = YOLO("yolov8n.pt")


def run_detection(video_path):
    cap = cv2.VideoCapture(video_path)

    while True:
        success, frame = cap.read()

        if not success:
            break

        results = model(frame)

        annotated_frame = results[0].plot()

        cv2.imshow("Metro AI Detection", annotated_frame)

        if cv2.waitKey(1) & 0xFF == ord("q"):
            break

    cap.release()
    cv2.destroyAllWindows()