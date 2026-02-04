


# server.py
from flask import Flask, request, Response, jsonify
from flask_cors import CORS
import threading
import time
import cv2
import urllib.parse
import logging

logging.basicConfig(level=logging.INFO)
app = Flask(__name__)
CORS(app)  # allow all origins for development

captures = {}
frames = {}
threads = {}
stop_flags = {}

def build_rtsp_from_conn(conn):
    user = conn.get("user", "")
    password = conn.get("password", "")
    ip = conn.get("ip")
    port = conn.get("port") or "554"
    channel = conn.get("channel") or "101"

    # URL-encode username/password only if provided as raw (not percent-encoded).
    user_enc = urllib.parse.quote(user, safe='')
    passwd_enc = urllib.parse.quote(password, safe='')

    rtsp = f"rtsp://{user_enc}:{passwd_enc}@{ip}:{port}/Streaming/Channels/{channel}"
    return rtsp

def capture_thread_fn(cam_id, rtsp_url, stop_event):
    logging.info(f"[capture] starting capture for {cam_id} -> {rtsp_url}")
    cap = None
    try:
        # Try with FFMPEG backend first
        cap = cv2.VideoCapture(rtsp_url, cv2.CAP_FFMPEG)
        if not cap.isOpened():
            logging.info(f"[capture] fallback VideoCapture for {cam_id}")
            cap = cv2.VideoCapture(rtsp_url)

        captures[cam_id] = cap

        last_log = time.time()
        while not stop_event.is_set():
            ret, frame = cap.read()
            if not ret or frame is None:
                # failed read; wait and continue retrying
                now = time.time()
                if now - last_log > 5:
                    logging.warning(f"[capture] failed read for {cam_id}, retrying")
                    last_log = now
                time.sleep(0.5)
                continue

            ret2, jpeg = cv2.imencode('.jpg', frame, [int(cv2.IMWRITE_JPEG_QUALITY), 80])
            if not ret2:
                time.sleep(0.02)
                continue

            frames[cam_id] = jpeg.tobytes()
            # control CPU/frame rate
            time.sleep(0.03)

    except Exception as e:
        logging.exception(f"[capture] error for {cam_id}: {e}")
    finally:
        logging.info(f"[capture] stopping capture for {cam_id}")
        if cap is not None:
            try:
                cap.release()
            except Exception:
                pass
        captures.pop(cam_id, None)
        frames.pop(cam_id, None)
        threads.pop(cam_id, None)
        stop_flags.pop(cam_id, None)

@app.route("/add_camera", methods=["POST"])
def add_camera():
    """
    Accepts either:
    { "id": 10, "name":"X", "location":"L", "rtsp_url":"rtsp://..." }
    or
    { "id": 10, "name":"X", "location":"L", "connection": { ip, user, password, port, channel } }
    """
    data = request.get_json()
    if not data:
        return jsonify({"started": False, "error": "invalid json"}), 400

    cam_id = data.get("id")
    if cam_id is None:
        return jsonify({"started": False, "error": "missing id"}), 400

    # if already running, return quickly
    if cam_id in threads:
        return jsonify({"started": True, "message": "already running"}), 200

    # Prefer explicit rtsp_url if provided (use as-is, don't re-encode)
    rtsp_url = data.get("rtsp_url")
    if not rtsp_url:
        conn = data.get("connection")
        if not conn or not conn.get("ip"):
            return jsonify({"started": False, "error": "missing connection or rtsp_url"}), 400
        rtsp_url = build_rtsp_from_conn(conn)

    stop_event = threading.Event()
    stop_flags[cam_id] = stop_event
    th = threading.Thread(target=capture_thread_fn, args=(cam_id, rtsp_url, stop_event), daemon=True)
    threads[cam_id] = th
    th.start()

    # Immediately return started: true so frontend doesn't block/wait
    return jsonify({"started": True, "rtsp_used": rtsp_url}), 200

def mjpeg_stream_generator(cam_id):
    boundary = "--frame"
    while True:
        # if streaming hasn't started yet, wait a bit
        if cam_id not in frames:
            time.sleep(0.2)
            continue
        frame = frames.get(cam_id)
        if not frame:
            time.sleep(0.05)
            continue

        yield (b"%s\r\n"
               b"Content-Type: image/jpeg\r\n"
               b"Content-Length: %d\r\n\r\n" % (boundary.encode(), len(frame))) + frame + b"\r\n"
        time.sleep(0.03)

@app.route("/camera_stream/<int:cam_id>")
def camera_stream(cam_id):
    if cam_id not in threads:
        return "Camera not started", 404
    return Response(mjpeg_stream_generator(cam_id),
                    mimetype='multipart/x-mixed-replace; boundary=frame')

@app.route("/stop_camera/<int:cam_id>", methods=["POST"])
def stop_camera(cam_id):
    ev = stop_flags.get(cam_id)
    if ev:
        ev.set()
        return jsonify({"stopped": True}), 200
    return jsonify({"stopped": False, "error": "not running"}), 404

if __name__ == "__main__":
    # Run on 0.0.0.0 so your frontend can reach it from the same machine or network
    app.run(host="0.0.0.0", port=5005, threaded=True)




