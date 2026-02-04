
# import os
# import sys
# import json
# import time
# import logging
# from pathlib import Path
# from datetime import datetime

# import cv2
# import requests
# import cloudinary
# import cloudinary.uploader
# from tqdm import tqdm
# from ultralytics import YOLO

# # Local imports (ensure these modules exist in your python directory)
# try:
#     from FaceRecognition import load_known_faces, recognize_faces
#     from summarizer import generate_incident_summary, generate_final_video_summary
# except ImportError as e:
#     print(f"❌ Import error: {e}")
#     print("Make sure FaceRecognition.py and summarizer.py are in the python directory")
#     sys.exit(1)

# # ============================================================
# # CONFIG
# # ============================================================
# UPLOAD_ROOT = "uploads"
# API_BASE = "http://localhost:5000/api"

# TARGET_FPS = 10
# FRAME_SAMPLE_THRESHOLD = 0.001
# PERSON_CLASS_ID = 0
# FACE_COOLDOWN = 5

# # Cloudinary configuration
# cloudinary.config(
#     cloud_name="dprwjya79",
#     api_key="943616652546731",
#     api_secret="khRZlG5lvjBiuvzJZZbmdIyf3OE"
# )

# # Logging configuration
# logging.basicConfig(
#     level=logging.INFO,
#     format="%(asctime)s | %(levelname)s | %(message)s",
#     handlers=[
#         logging.FileHandler(f"analysis_{datetime.now().strftime('%Y%m%d_%H%M%S')}.log"),
#         logging.StreamHandler()
#     ]
# )

# logger = logging.getLogger(__name__)




# def get_latest_uploaded_folder(upload_root):
#     """Return the last modified folder inside uploads/"""
#     try:
#         folders = [
#             f for f in os.listdir(upload_root)
#             if os.path.isdir(os.path.join(upload_root, f))
#         ]
#         if not folders:
#             return None
        
#         # Pick folder with latest modified timestamp
#         latest = max(
#             folders,
#             key=lambda f: os.path.getmtime(os.path.join(upload_root, f))
#         )
#         return latest
#     except Exception as e:
#         logger.error(f"❌ Failed to detect latest folder: {e}")
#         return None


# # ============================================================
# # API HELPER FUNCTIONS
# # ============================================================
# def api_request(method, endpoint, data=None, retries=3):
#     """Make API request with retry logic"""
#     url = f"{API_BASE}/{endpoint}"
    
#     for attempt in range(retries):
#         try:
#             if method == "POST":
#                 response = requests.post(url, json=data, timeout=30)
#             elif method == "GET":
#                 response = requests.get(url, timeout=30)
#             elif method == "PUT":
#                 response = requests.put(url, json=data, timeout=30)
#             else:
#                 raise ValueError(f"Unsupported method: {method}")
            
#             response.raise_for_status()
#             return response.json()
            
#         except requests.exceptions.RequestException as e:
#             if attempt == retries - 1:
#                 logger.error(f"API request failed after {retries} attempts: {e}")
#                 raise
#             logger.warning(f"API request failed (attempt {attempt + 1}/{retries}), retrying...")
#             time.sleep(2 ** attempt)  # Exponential backoff
#             continue
    
#     return None

# def get_folder_by_name(folder_name):
#     """Get folder by name from API"""
#     try:
#         response = api_request("GET", f"jobs/{folder_name}/analysis")
#         return response
#     except:
#         # Try to get from folders endpoint
#         folders = api_request("GET", "folders")
#         if folders and "folders" in folders:
#             for folder in folders["folders"]:
#                 if folder["name"] == folder_name:
#                     return folder
#         return None

# def get_video_by_name(folder_id, video_name):
#     """Check if video exists in folder"""
#     try:
#         # This would need a proper endpoint
#         return None
#     except:
#         return None

# def create_folder_in_db(folder_name, description="Video analysis folder"):
#     """Create folder in database via API"""
#     try:
#         data = {
#             "name": folder_name,
#             "description": description,
#             "createdBy": "python_analyzer"
#         }
#         response = api_request("POST", "folders", data)
#         return response.get("folderId") if response else None
#     except Exception as e:
#         logger.error(f"Failed to create folder in DB: {e}")
#         return None

# def register_video_in_db(folder_id, video_name, video_path, duration="00:00:00"):
#     """Register video in database via API"""
#     try:
#         data = {
#             "folderId": folder_id,
#             "originalName": video_name,
#             "videoUrl": f"/uploads/{os.path.basename(os.path.dirname(video_path))}/{video_name}",
#             "duration": duration
#         }
#         response = api_request("POST", "videos", data)
#         return response.get("videoId") if response else None
#     except Exception as e:
#         logger.error(f"Failed to register video in DB: {e}")
#         return None

# def send_frame_to_db(payload):
#     """Send frame data to API"""
#     try:
#         response = api_request("POST", "frames", payload)
#         return response is not None
#     except Exception as e:
#         logger.error(f"Failed to send frame to DB: {e}")
#         return False

# def complete_video_in_db(video_id, payload):
#     """Mark video as complete in database"""
#     try:
#         response = api_request("POST", f"videos/{video_id}/complete", payload)
#         return response is not None
#     except Exception as e:
#         logger.error(f"Failed to complete video in DB: {e}")
#         return False

# # ============================================================
# # HELPER FUNCTIONS
# # ============================================================
# def format_timestamp(seconds):
#     """Convert seconds to MM:SS format"""
#     seconds = int(seconds)
#     minutes = seconds // 60
#     seconds = seconds % 60
#     return f"{minutes:02d}:{seconds:02d}"

# def upload_frame_to_cloudinary(frame):
#     """Upload frame to Cloudinary"""
#     try:
#         # Encode frame to JPEG
#         success, buffer = cv2.imencode('.jpg', frame)
#         if not success:
#             logger.error("Failed to encode frame to JPEG")
#             return None
        
#         # Upload to Cloudinary
#         upload_result = cloudinary.uploader.upload(
#             buffer.tobytes(),
#             folder="video_analysis/frames/"
#         )
        
#         return upload_result.get('secure_url')
    
#     except Exception as e:
#         logger.error(f"Failed to upload frame to Cloudinary: {e}")
#         return None

# def get_video_duration(video_path):
#     """Get duration of video in seconds"""
#     try:
#         cap = cv2.VideoCapture(video_path)
#         fps = cap.get(cv2.CAP_PROP_FPS)
#         frame_count = cap.get(cv2.CAP_PROP_FRAME_COUNT)
#         cap.release()
        
#         if fps > 0:
#             return frame_count / fps
#         return 0
#     except:
#         return 0

# # ============================================================
# # MAIN VIDEO PROCESSOR
# # ============================================================
# def process_video(video_path, folder_id, folder_name, index, total):
#     """Process a single video file"""
#     video_name = os.path.basename(video_path)
#     logger.info(f"🎥 [{index}/{total}] Processing → {video_name}")
    
#     # Open video
#     cap = cv2.VideoCapture(video_path)
#     if not cap.isOpened():
#         logger.error(f"❌ Failed to open video: {video_path}")
#         return None
    
#     # Get video properties
#     fps = cap.get(cv2.CAP_PROP_FPS) or 24
#     total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
#     duration = total_frames / fps if fps > 0 else 0
#     duration_str = format_timestamp(duration)
    
#     logger.info(f"📊 Video info: {duration_str} duration, {fps:.1f} FPS, {total_frames} frames")
    
#     # Register video in database
#     video_id = register_video_in_db(folder_id, video_name, video_path, duration_str)
#     if not video_id:
#         logger.error(f"❌ Failed to register video in database: {video_name}")
#         cap.release()
#         return None
    
#     logger.info(f"✅ Registered video in DB: {video_name} (ID: {video_id})")
    
#     # Process frames
#     frame_summaries = []
#     last_seen = {}
#     frame_idx = 0
#     next_sample = 0
    
#     # Progress bar
#     total_target_frames = int(duration * TARGET_FPS) if duration > 0 else 100
#     pbar = tqdm(total=total_target_frames, desc=f"Processing {video_name}", unit="frame")
    
#     while True:
#         ret, frame = cap.read()
#         if not ret:
#             break
        
#         current_time = frame_idx / fps
        
#         # Sample frame at target FPS
#         if current_time + FRAME_SAMPLE_THRESHOLD >= next_sample:
            
#             # Run YOLO detection
#             try:
#                 results = yolo(frame, verbose=False)[0]
#                 persons = []
                
#                 if results.boxes:
#                     for box in results.boxes:
#                         if int(box.cls[0]) == PERSON_CLASS_ID:
#                             x1, y1, x2, y2 = map(int, box.xyxy[0])
#                             persons.append((x1, y1, x2, y2))
                
#                 # Face recognition for detected persons
#                 if persons:
#                     matches = []
#                     for (x1, y1, x2, y2) in persons:
#                         roi = frame[y1:y2, x1:x2]
                        
#                         # Skip if ROI is too small
#                         if roi.shape[0] < 20 or roi.shape[1] < 20:
#                             continue
                        
#                         # Recognize faces
#                         face_results = recognize_faces(roi, known_embeddings, known_names)
#                         if face_results:
#                             for name, confidence in face_results:
#                                 matches.append((name, confidence, (x1, y1, x2, y2)))
                    
#                     # Apply cooldown logic
#                     final_faces = []
#                     for name, confidence, box in matches:
#                         last_time = last_seen.get(name, -9999)
#                         if current_time - last_time >= FACE_COOLDOWN:
#                             final_faces.append((name, confidence, box))
#                             last_seen[name] = current_time
                    
#                     # Process recognized faces
#                     if final_faces:
#                         # Create annotated frame
#                         annotated = frame.copy()
#                         suspects = []
                        
#                         for name, confidence, (x1, y1, x2, y2) in final_faces:
#                             suspects.append(name)
                            
#                             # Draw bounding box
#                             cv2.rectangle(annotated, (x1, y1), (x2, y2), (0, 255, 0), 2)
#                             cv2.putText(
#                                 annotated, 
#                                 f"{name} ({confidence:.2f})",
#                                 (x1, y1 - 10),
#                                 cv2.FONT_HERSHEY_SIMPLEX,
#                                 0.6, (0, 255, 0), 2
#                             )
                        
#                         # Upload annotated image
#                         image_url = upload_frame_to_cloudinary(annotated)
                        
#                         if image_url:
#                             # Generate summary
#                             summary = generate_incident_summary(
#                                 snapshot_url=image_url,
#                                 category="Face Recognition",
#                                 suspects=suspects,
#                                 cam_id="CAM-01"
#                             )
#                             frame_summaries.append(summary)
                            
#                             # Prepare frame payload
#                             payload = {
#                                 "folderId": folder_id,
#                                 "videoId": video_id,
#                                 "timestamp": format_timestamp(current_time),
#                                 "imageUrl": image_url,
#                                 "shortSummary": summary,
#                                 "weapon": {"detected": False},
#                                 "face": {
#                                     "person_id": ", ".join(suspects),
#                                     "confidence": float(final_faces[0][1]) if final_faces else 0,
#                                     "image_url": image_url
#                                 },
#                                 "anomaly": {
#                                     "anomaly_type": "",
#                                     "severity_score": 0
#                                 }
#                             }
                            
#                             # Send to API
#                             if send_frame_to_db(payload):
#                                 logger.info(f"📤 Sent frame: {suspects} at {format_timestamp(current_time)}")
#                             else:
#                                 logger.warning(f"⚠️ Failed to send frame to API")
                
#             except Exception as e:
#                 logger.error(f"❌ Error processing frame {frame_idx}: {e}")
            
#             next_sample += 1.0 / TARGET_FPS
#             pbar.update(1)
        
#         frame_idx += 1
    
#     # Cleanup
#     pbar.close()
#     cap.release()
    
#     # Generate final summary
#     final_summary = "No activity detected."
#     if frame_summaries:
#         try:
#             final_summary = generate_final_video_summary(frame_summaries)
#         except Exception as e:
#             logger.error(f"❌ Error generating final summary: {e}")
#             final_summary = "Analysis completed with detected faces."
    
#     # Mark video as complete
#     completion_payload = {
#         "finalSummary": final_summary,
#         "threatLevel": "low",
#         "confidence": 0.90 if frame_summaries else 0.10
#     }
    
#     if complete_video_in_db(video_id, completion_payload):
#         logger.info(f"✅ Completed video: {video_name}")
#         logger.info(f"📝 Final Summary: {final_summary}")
#     else:
#         logger.error(f"❌ Failed to mark video as complete: {video_name}")
    
#     return video_id

# # ============================================================
# # FOLDER PROCESSOR
# # ============================================================
# def process_folder(folder_path):
#     """Process all videos in a folder"""
#     folder_name = os.path.basename(folder_path)
#     logger.info(f"\n{'='*60}")
#     logger.info(f"📁 STARTING ANALYSIS FOR FOLDER: {folder_name}")
#     logger.info(f"{'='*60}")
    
#     # Check if folder exists
#     if not os.path.exists(folder_path):
#         logger.error(f"❌ Folder not found: {folder_path}")
#         return False
    
#     # Get or create folder in database
#     folder_info = get_folder_by_name(folder_name)
#     if folder_info and "folderId" in folder_info:
#         folder_id = folder_info["folderId"]
#         logger.info(f"✅ Found existing folder in DB: {folder_name} (ID: {folder_id})")
#     else:
#         folder_id = create_folder_in_db(folder_name, "Automatically created by analyzer")
#         if not folder_id:
#             logger.error(f"❌ Failed to create folder in DB: {folder_name}")
#             return False
#         logger.info(f"✅ Created new folder in DB: {folder_name} (ID: {folder_id})")
    
#     # Find video files
#     video_extensions = ('.mp4', '.avi', '.mkv', '.mov', '.flv', '.wmv')
#     videos = [
#         v for v in os.listdir(folder_path)
#         if v.lower().endswith(video_extensions)
#     ]
    
#     if not videos:
#         logger.warning(f"⚠️ No video files found in folder: {folder_path}")
#         return False
    
#     logger.info(f"📹 Found {len(videos)} video(s) to process")
    
#     # Load ML models
#     logger.info("🔄 Loading ML models...")
#     try:
#         global yolo, known_embeddings, known_names
        
#         yolo = YOLO("yolov8n.pt")
#         known_embeddings, known_names = load_known_faces("known_faces")
        
#         logger.info("✅ ML models loaded successfully")
#     except Exception as e:
#         logger.error(f"❌ Failed to load ML models: {e}")
#         return False
    
#     # Process each video
#     successful_videos = 0
#     for i, video_file in enumerate(videos, 1):
#         video_path = os.path.join(folder_path, video_file)
        
#         try:
#             video_id = process_video(video_path, folder_id, folder_name, i, len(videos))
#             if video_id:
#                 successful_videos += 1
#         except Exception as e:
#             logger.error(f"❌ Error processing video {video_file}: {e}")
    
#     logger.info(f"\n{'='*60}")
#     logger.info(f"📊 ANALYSIS COMPLETE FOR FOLDER: {folder_name}")
#     logger.info(f"✅ Successfully processed: {successful_videos}/{len(videos)} videos")
#     logger.info(f"{'='*60}")
    
#     return successful_videos > 0

# # ============================================================
# # MAIN EXECUTION
# # ============================================================
# def main():
#     """Main function - called from command line"""
#     if len(sys.argv) < 2:
#         print("Usage: python analyze_folder.py <folder_name>")
#         print("Example: python analyze_folder.py folder5")
#         sys.exit(1)
    
#     folder_name = sys.argv[1]
#     folder_path = os.path.join(UPLOAD_ROOT, folder_name)
    
#     logger.info(f"🚀 Starting automatic analysis for folder: {folder_name}")
#     logger.info(f"📁 Folder path: {folder_path}")
    
#     # Process the folder
#     success = process_folder(folder_path)
    
#     if success:
#         logger.info(f"✅ Analysis completed successfully for: {folder_name}")
#         sys.exit(0)
#     else:
#         logger.error(f"❌ Analysis failed or incomplete for: {folder_name}")
#         sys.exit(1)

# # if __name__ == "__main__":
# #     main()


# def main():
#     """Main function - auto-detect latest folder if none is passed"""
    
#     # If backend provided a folder name → use it
#     if len(sys.argv) >= 2:
#         folder_name = sys.argv[1]
#         logger.info(f"📌 Folder provided by backend: {folder_name}")
#     else:
#         # Auto-detect latest uploaded folder
#         logger.info("🔍 No folder provided. Auto-detecting latest uploaded folder...")
#         folder_name = get_latest_uploaded_folder(UPLOAD_ROOT)

#         if not folder_name:
#             logger.error("❌ No folders found in uploads/. Nothing to analyze.")
#             sys.exit(1)

#         logger.info(f"📁 Latest uploaded folder detected: {folder_name}")

#     folder_path = os.path.join(UPLOAD_ROOT, folder_name)

#     logger.info(f"🚀 Starting automatic analysis for folder: {folder_name}")
#     logger.info(f"📂 Folder path: {folder_path}")

#     # Process the folder
#     success = process_folder(folder_path)

#     if success:
#         logger.info(f"✅ Analysis completed successfully for: {folder_name}")
#         sys.exit(0)
#     else:
#         logger.error(f"❌ Analysis failed or incomplete for: {folder_name}")
#         sys.exit(1)



import os
import sys
import json
import time
import logging
from pathlib import Path
from datetime import datetime

import cv2
import requests
import cloudinary
import cloudinary.uploader
from tqdm import tqdm
from ultralytics import YOLO

# Local imports
try:
    from FaceRecognition import load_known_faces, recognize_faces
    from summarizer import generate_incident_summary, generate_final_video_summary
except ImportError as e:
    print(f"❌ Import error: {e}")
    print("Make sure FaceRecognition.py and summarizer.py are in the python directory")
    sys.exit(1)

# ============================================================
# CONFIG
# ============================================================
UPLOAD_ROOT = "uploads"
API_BASE = "http://localhost:5000/api"

TARGET_FPS = 10
FRAME_SAMPLE_THRESHOLD = 0.001
PERSON_CLASS_ID = 0
FACE_COOLDOWN = 5

# Cloudinary configuration
cloudinary.config(
    cloud_name="dprwjya79",
    api_key="943616652546731",
    api_secret="khRZlG5lvjBiuvzJZZbmdIyf3OE"
)

# Logging configuration
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s",
    handlers=[
        logging.FileHandler(f"analysis_{datetime.now().strftime('%Y%m%d_%H%M%S')}.log"),
        logging.StreamHandler()
    ]
)

logger = logging.getLogger(__name__)


# ============================================================
# LATEST FOLDER DETECTOR
# ============================================================
def get_latest_uploaded_folder(upload_root):
    """Return the last modified folder inside uploads/"""
    try:
        folders = [
            f for f in os.listdir(upload_root)
            if os.path.isdir(os.path.join(upload_root, f))
        ]
        if not folders:
            return None
        
        latest = max(
            folders,
            key=lambda f: os.path.getmtime(os.path.join(upload_root, f))
        )
        return latest
    except Exception as e:
        logger.error(f"❌ Failed to detect latest folder: {e}")
        return None


# ============================================================
# API HELPERS
# ============================================================
def api_request(method, endpoint, data=None, retries=3):
    url = f"{API_BASE}/{endpoint}"

    for attempt in range(retries):
        try:
            if method == "POST":
                response = requests.post(url, json=data, timeout=30)
            elif method == "GET":
                response = requests.get(url, timeout=30)
            elif method == "PUT":
                response = requests.put(url, json=data, timeout=30)
            else:
                raise ValueError(f"Unsupported method: {method}")

            response.raise_for_status()
            return response.json()

        except requests.exceptions.RequestException as e:
            if attempt == retries - 1:
                logger.error(f"API request failed after {retries} attempts: {e}")
                raise
            logger.warning(f"API request failed (attempt {attempt+1}/{retries}), retrying...")
            time.sleep(2**attempt)
            continue

    return None


def get_folder_by_name(folder_name):
    try:
        response = api_request("GET", f"jobs/{folder_name}/analysis")
        return response
    except:
        folders = api_request("GET", "folders")
        if folders and "folders" in folders:
            for folder in folders["folders"]:
                if folder["name"] == folder_name:
                    return folder
        return None


def create_folder_in_db(folder_name, description="Video analysis folder"):
    try:
        data = {
            "name": folder_name,
            "description": description,
            "createdBy": "python_analyzer"
        }
        response = api_request("POST", "folders", data)
        return response.get("folderId") if response else None
    except Exception as e:
        logger.error(f"Failed to create folder in DB: {e}")
        return None


def register_video_in_db(folder_id, video_name, video_path, duration="00:00:00"):
    try:
        data = {
            "folderId": folder_id,
            "originalName": video_name,
            "videoUrl": f"/uploads/{os.path.basename(os.path.dirname(video_path))}/{video_name}",
            "duration": duration
        }
        response = api_request("POST", "videos", data)
        return response.get("_id") or response.get("videoId") if response else None
    except Exception as e:
        logger.error(f"Failed to register video in DB: {e}")
        return None


def send_frame_to_db(payload):
    try:
        response = api_request("POST", "frames", payload)
        return response is not None
    except Exception as e:
        logger.error(f"Failed to send frame to DB: {e}")
        return False


def complete_video_in_db(video_id, payload):
    try:
        response = api_request("POST", f"videos/{video_id}/complete", payload)
        return response is not None
    except Exception as e:
        logger.error(f"Failed to complete video in DB: {e}")
        return False


# ============================================================
# HELPER FUNCTIONS
# ============================================================
def format_timestamp(seconds):
    seconds = int(seconds)
    return f"{seconds//60:02d}:{seconds%60:02d}"


def upload_frame_to_cloudinary(frame):
    try:
        success, buffer = cv2.imencode('.jpg', frame)
        if not success:
            logger.error("Failed to encode frame")
            return None
        
        upload_result = cloudinary.uploader.upload(
            buffer.tobytes(),
            folder="video_analysis/frames/"
        )
        return upload_result.get('secure_url')

    except Exception as e:
        logger.error(f"Cloudinary upload failed: {e}")
        return None


# ============================================================
# VIDEO PROCESSOR
# ============================================================
def process_video(video_path, folder_id, folder_name, index, total):
    video_name = os.path.basename(video_path)
    logger.info(f"🎥 [{index}/{total}] Processing → {video_name}")
    print(f"🎬 Now Processing → {video_name}")

    cap = cv2.VideoCapture(video_path)
    print("open cv -> ",cap)
    if not cap.isOpened():
        logger.error(f"❌ Cannot open video: {video_path}")
        return None

    fps = cap.get(cv2.CAP_PROP_FPS) or 24
    total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    duration = total_frames / fps if fps else 0
    duration_str = format_timestamp(duration)

    video_id = register_video_in_db(folder_id, video_name, video_path, duration_str)
    print("Video id -> ",video_id)
    if not video_id:
        return None

    pbar = tqdm(total=int(duration * TARGET_FPS), desc=f"Processing {video_name}")

    frame_idx = 0
    next_sample = 0
    frame_summaries = []
    last_seen = {}

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        current_time = frame_idx / fps

        if current_time >= next_sample:
            try:
                results = yolo(frame, verbose=False)[0]
                persons = []

                if results.boxes:
                    for box in results.boxes:
                        if int(box.cls[0]) == PERSON_CLASS_ID:
                            x1, y1, x2, y2 = map(int, box.xyxy[0])
                            persons.append((x1, y1, x2, y2))

                # Face Recognition
                matches = []
                for (x1, y1, x2, y2) in persons:
                    roi = frame[y1:y2, x1:x2]
                    if roi.shape[0] < 20 or roi.shape[1] < 20:
                        continue
                    results = recognize_faces(roi, known_embeddings, known_names)
                    if results:
                        for name, confidence, _box in results:
                            matches.append((name, confidence, (x1, y1, x2, y2)))


                # Apply cooldown
                final_faces = []
                for name, confidence, box in matches:
                    last_time = last_seen.get(name, -999)
                    if current_time - last_time >= FACE_COOLDOWN:
                        final_faces.append((name, confidence, box))
                        last_seen[name] = current_time

                if final_faces:
                    annotated = frame.copy()
                    suspects = []

                    for name, confidence, (x1, y1, x2, y2) in final_faces:
                        suspects.append(name)
                        cv2.rectangle(annotated, (x1, y1), (x2, y2), (0,255,0), 2)
                        cv2.putText(
                            annotated, f"{name}({confidence:.2f})",
                            (x1, y1-10), cv2.FONT_HERSHEY_SIMPLEX,
                            0.6, (0,255,0), 2
                        )

                    img_url = upload_frame_to_cloudinary(annotated)
                    if img_url:
                        summary = generate_incident_summary(
                            snapshot_url=img_url,
                            category="Face Recognition",
                            suspects=suspects,
                            cam_id="CAM-01"
                        )
                        frame_summaries.append(summary)

                        payload = {
                            "folderId": folder_id,
                            "videoId": video_id,
                            "timestamp": format_timestamp(current_time),
                            "imageUrl": img_url,
                            "shortSummary": summary,
                            "face": {
                                "person_id": ", ".join(suspects),
                                "confidence": float(final_faces[0][1]),
                                "image_url": img_url
                            },
                            "weapon": {"detected": False},
                            "anomaly": {"anomaly_type": "", "severity_score": 0}
                        }

                        send_frame_to_db(payload)

            except Exception as e:
                logger.error(f"Frame error: {e}")

            next_sample += 1.0 / TARGET_FPS
            pbar.update(1)

        frame_idx += 1

    cap.release()
    pbar.close()

    final_summary = (
        generate_final_video_summary(frame_summaries)
        if frame_summaries else "No activity detected."
    )

    complete_video_in_db(video_id, {
        "finalSummary": final_summary,
        "threatLevel": "low",
        "confidence": 0.9 if frame_summaries else 0.1
    })

    logger.info(f"📝 Final Summary for {video_name}: {final_summary}")
    return video_id


# ============================================================
# FOLDER PROCESSOR
# ============================================================
def process_folder(folder_path):
    folder_name = os.path.basename(folder_path)
    print(f"\n==============================")
    print(f"📁 ANALYZING FOLDER → {folder_name}")
    print(f"==============================\n")

    if not os.path.exists(folder_path):
        logger.error(f"❌ Folder not found: {folder_path}")
        return False

    folder_info = get_folder_by_name(folder_name)
    if folder_info and "folderId" in folder_info:
        folder_id = folder_info["folderId"]
    else:
        folder_id = create_folder_in_db(folder_name)

    # Video files
    video_files = [
        v for v in os.listdir(folder_path)
        if v.lower().endswith(('.mp4','.mkv','.avi','.mov'))
    ]

    if not video_files:
        logger.warning(f"⚠️ No videos in {folder_name}")
        return False

    # Load models
    print("🔄 Loading ML models...")
    global yolo, known_embeddings, known_names
    yolo = YOLO("yolov8n.pt")
    known_embeddings, known_names = load_known_faces()

    for idx, video in enumerate(video_files, start=1):
        video_path = os.path.join(folder_path, video)
        process_video(video_path, folder_id, folder_name, idx, len(video_files))

    print(f"✅ Completed folder: {folder_name}\n")
    return True


# ============================================================
# MAIN
# ============================================================
def main():
    print(f"🐍 Python CWD: {os.getcwd()}")

    # Use backend folder name if provided
    if len(sys.argv) >= 2:
        folder_name = sys.argv[1]
        print(f"📌 Folder passed from backend: {folder_name}")
    else:
        print("🔍 No folder passed. Detecting latest folder...")
        folder_name = get_latest_uploaded_folder(UPLOAD_ROOT)

        if not folder_name:
            print("❌ No folders found inside uploads/")
            sys.exit(1)

        print(f"📌 Latest folder detected: {folder_name}")

    folder_path = os.path.join(UPLOAD_ROOT, folder_name)
    print(f"📂 Full folder path: {folder_path}")

    success = process_folder(folder_path)
    sys.exit(0 if success else 1)


if __name__ == "__main__":
    main()
