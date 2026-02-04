from flask import Flask, Response
from flask_cors import CORS
import cv2
import threading
import time

app = Flask(__name__)
CORS(app)

# -------------------------------
# CONFIGURE CAMERA INDEXES
# cam 3 = laptop camera
# cam 5 = external webcam
# -------------------------------
CAMERA_SOURCES = {
    3: 0,  # laptop cam
    5: 1,  # external USB cam
}

# Store threads & frames
camera_threads = {}
camera_frames = {}
lock = threading.Lock()

# -------------------------------
# (OPTIONAL) LOAD YOUR MODELS HERE
# weapon_model = YOLO("best.pt")
# face_model = ...
# -------------------------------


def start_camera_reader(cam_id, source):
    """Background thread for each camera"""
    cap = cv2.VideoCapture(source)

    if not cap.isOpened():
        print(f"❌ Cannot open camera {cam_id}")
        return

    print(f"✅ Camera {cam_id} started (source={source})")

    while True:
        ret, frame = cap.read()
        if not ret:
            continue

        # ---------------------------------
        # RUN YOUR ML MODELS HERE
        # Example:
        # detections = weapon_model(frame)
        # frame = draw_boxes(frame, detections)
        # ---------------------------------

        _, jpeg = cv2.imencode('.jpg', frame)
        with lock:
            camera_frames[cam_id] = jpeg.tobytes()


@app.route("/camera_stream/<int:cam_id>")
def camera_stream(cam_id):
    """MJPEG stream to frontend <img src>"""

    def generate():
        while True:
            with lock:
                frame = camera_frames.get(cam_id, None)

            if frame is not None:
                yield (
                    b"--frame\r\n"
                    b"Content-Type: image/jpeg\r\n\r\n" + frame + b"\r\n"
                )
            time.sleep(0.03)

    return Response(generate(), mimetype="multipart/x-mixed-replace; boundary=frame")


def start_all_cameras():
    for cam_id, source in CAMERA_SOURCES.items():
        t = threading.Thread(target=start_camera_reader, args=(cam_id, source), daemon=True)
        camera_threads[cam_id] = t
        t.start()


if __name__ == "__main__":
    start_all_cameras()
    print("🚀 Streaming server started on http://localhost:5000")
    app.run(host="0.0.0.0", port=5000, threaded=True)
