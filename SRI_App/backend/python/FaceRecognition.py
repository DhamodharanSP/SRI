# import os
# import cv2
# import torch
# import numpy as np
# from facenet_pytorch import InceptionResnetV1, MTCNN
# from sklearn.metrics.pairwise import cosine_similarity

# device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
# print(f"Using device: {device}")

# mtcnn = MTCNN(keep_all=True, device=device)
# resnet = InceptionResnetV1(pretrained='vggface2').eval().to(device)

# # ---------------------------
# # Known Faces
# # ---------------------------
# def load_known_faces(folder_path = "known_faces"):
#     known_embeddings, known_names = [], []
#     for filename in os.listdir(folder_path):
#         if filename.lower().endswith(('.jpg', '.png', '.jpeg')):
#             path = os.path.join(folder_path, filename)
#             image = cv2.imread(path)
#             if image is None: continue
#             image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
#             boxes, _ = mtcnn.detect(image_rgb)
#             if boxes is not None:
#                 for box in boxes:
#                     face_tensor = extract_face(image_rgb, box)
#                     if face_tensor is not None:
#                         embedding = compute_embedding(face_tensor)
#                         if embedding is not None:
#                             known_embeddings.append(embedding)
#                             known_names.append(os.path.splitext(filename)[0])
#     return known_embeddings, known_names

# def extract_face(image, box):
#     x1, y1, x2, y2 = [max(0, int(c)) for c in box]
#     face = image[y1:y2, x1:x2]
#     if face.size == 0: return None
#     face_resized = cv2.resize(face, (160, 160))
#     face_tensor = torch.tensor(face_resized).permute(2,0,1).unsqueeze(0).float()/255.0
#     return face_tensor.to(device)

# def compute_embedding(face_tensor):
#     with torch.no_grad():
#         return resnet(face_tensor).cpu().numpy().flatten()

# def recognize_faces(image, known_embeddings, known_names, threshold=0.45):
#     image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
#     boxes, _ = mtcnn.detect(image_rgb)
#     results = []
#     if boxes is not None:
#         for box in boxes:
#             face_tensor = extract_face(image_rgb, box)
#             if face_tensor is not None:
#                 embedding = compute_embedding(face_tensor)
#                 sims = [cosine_similarity([embedding],[k])[0,0] for k in known_embeddings]
#                 idx = np.argmax(sims)
#                 score = sims[idx]
#                 name = known_names[idx] if score > threshold else "Unknown"
#                 results.append((name, score, box))
#     return results

import os
import cv2
import torch
import numpy as np
from facenet_pytorch import InceptionResnetV1, MTCNN
from sklearn.metrics.pairwise import cosine_similarity

device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
print(f"Using device: {device}")

mtcnn = MTCNN(keep_all=True, device=device)
resnet = InceptionResnetV1(pretrained='vggface2').eval().to(device)


# ============================================================
# GLOBAL ROOT FOR known_faces
# ============================================================
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
KNOWN_FACES_DIR = os.path.join(SCRIPT_DIR, "known_faces")

print(f"🔍 FaceRecognition ROOT DIR: {SCRIPT_DIR}")
print(f"🔍 FaceRecognition known_faces DIR: {KNOWN_FACES_DIR}")


# ============================================================
# LOAD KNOWN FACES
# ============================================================
def load_known_faces(folder_path=KNOWN_FACES_DIR):

    # Ensure absolute path is used
    abs_path = folder_path
    print(f"📂 Loading known faces from: {abs_path}")

    known_embeddings = []
    known_names = []

    # Folder not found → return empty lists safely
    if not os.path.exists(abs_path):
        print(f"❌ known_faces folder NOT FOUND at {abs_path}")
        return known_embeddings, known_names

    files = []
    try:
        files = os.listdir(abs_path)
        print(f"ℹ️ Found files: {files}")
    except Exception as e:
        print(f"❌ Could not list folder {abs_path}: {e}")
        return known_embeddings, known_names

    # Process each image
    for filename in files:
        if not filename.lower().endswith((".jpg", ".jpeg", ".png")):
            continue

        img_path = os.path.join(abs_path, filename)
        image = cv2.imread(img_path)
        if image is None:
            print(f"⚠️ Unable to read: {img_path}")
            continue

        img_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

        try:
            boxes, _ = mtcnn.detect(img_rgb)
        except Exception as e:
            print(f"⚠️ MTCNN error on {filename}: {e}")
            continue

        if boxes is None:
            print(f"⚠️ No face detected in {filename}")
            continue

        for box in boxes:
            face_tensor = extract_face(img_rgb, box)
            if face_tensor is None:
                continue

            embedding = compute_embedding(face_tensor)
            if embedding is None:
                continue

            known_embeddings.append(embedding)
            known_names.append(os.path.splitext(filename)[0])
            print(f"✅ Loaded known face: {filename}")

    print(f"✔ Total known faces loaded: {len(known_names)}")
    return known_embeddings, known_names


# ============================================================
# EXTRACT FACE
# ============================================================
def extract_face(image, box):
    x1, y1, x2, y2 = [max(0, int(c)) for c in box]
    face = image[y1:y2, x1:x2]

    if face.size == 0:
        return None

    face_resized = cv2.resize(face, (160, 160))
    face_tensor = torch.tensor(face_resized).permute(2, 0, 1).unsqueeze(0).float() / 255.0
    return face_tensor.to(device)


# ============================================================
# COMPUTE EMBEDDING
# ============================================================
def compute_embedding(face_tensor):
    try:
        with torch.no_grad():
            return resnet(face_tensor).cpu().numpy().flatten()
    except Exception as e:
        print(f"⚠️ Embedding error: {e}")
        return None


# ============================================================
# RECOGNIZE FACES
# ============================================================
def recognize_faces(image, known_embeddings, known_names, threshold=0.45):
    image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
    try:
        boxes, _ = mtcnn.detect(image_rgb)
    except Exception as e:
        print(f"⚠️ MTCNN detection error: {e}")
        return []

    results = []

    if boxes is None:
        return results

    for box in boxes:
        face_tensor = extract_face(image_rgb, box)
        if face_tensor is None:
            continue

        embedding = compute_embedding(face_tensor)
        if embedding is None:
            continue

        if len(known_embeddings) == 0:
            results.append(("Unknown", 0.0, box))
            continue

        sims = [cosine_similarity([embedding], [k])[0, 0] for k in known_embeddings]
        best_idx = int(np.argmax(sims))
        best_score = sims[best_idx]

        name = known_names[best_idx] if best_score > threshold else "Unknown"
        results.append((name, best_score, box))

    return results

