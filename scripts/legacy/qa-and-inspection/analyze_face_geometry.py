import numpy as np
from PIL import Image
import os

def analyze_image(path):
    im = Image.open(path).convert('RGB')
    arr = np.array(im)
    h, w, _ = arr.shape
    
    # Skin tone detection in YCbCr or RGB
    # Standard skin color range in RGB: R > G > B, R > 95, G > 40, B > 20, max(R,G,B) - min(R,G,B) > 15, abs(R - G) > 15
    r = arr[:, :, 0].astype(int)
    g = arr[:, :, 1].astype(int)
    b = arr[:, :, 2].astype(int)
    
    skin_mask = (r > 80) & (g > 40) & (b > 25) & (r > g) & (g > b) & ((r - g) >= 10) & ((r - b) >= 15)
    
    # Find bounding box of skin mask
    y_indices, x_indices = np.where(skin_mask)
    if len(y_indices) == 0:
        return None
    
    # Restrict to center 80% to exclude background noise
    cx = w // 2
    center_filter = (x_indices >= cx - 350) & (x_indices <= cx + 350) & (y_indices >= 250) & (y_indices <= 1500)
    y_filtered = y_indices[center_filter]
    x_filtered = x_indices[center_filter]
    
    if len(y_filtered) == 0:
        return None
    
    top_y = int(np.percentile(y_filtered, 2))      # Forehead / hairline
    bottom_y = int(np.percentile(y_filtered, 98))  # Lower neck / chin
    left_x = int(np.percentile(x_filtered, 2))
    right_x = int(np.percentile(x_filtered, 98))
    face_cx = int(np.median(x_filtered))
    
    # Chin is usually around 75-80% of face+neck or bottom of jaw
    # Let's inspect brightness/contrast profile vertically along face_cx
    vert_profile = arr[top_y:bottom_y, face_cx-50:face_cx+50, :].mean(axis=(1, 2))
    
    return {
        "width": w, "height": h,
        "skin_top": top_y, "skin_bottom": bottom_y,
        "skin_left": left_x, "skin_right": right_x,
        "face_cx": face_cx,
        "face_w": right_x - left_x,
        "face_h": bottom_y - top_y,
    }

folders = [
    "leonardo-model-ranking",
    "tom-cruise-ranking",
    "angelina-jolie-ranking",
    "patrick-bateman-ranking",
    "tony-stark-ranking",
]

for f in folders:
    p = rf"C:\Users\myoun\Desktop\codex-videogen\remotion\public\{f}\tier_d.png"
    if os.path.exists(p):
        res = analyze_image(p)
        print(f"\n=== {f} ===")
        print(res)
        
        # Calculate key anatomical features based on standard facial golden proportions:
        # Standard head: top of forehead to chin:
        # If skin_top is hairline (~0.0), eyes are at ~42-45% of face height
        # Nose tip at ~60-65%
        # Cheeks at ~60-65%, x = face_cx +/- 0.28 * face_w
        # Mouth at ~75-78%
        # Chin at ~88-92%
        # Neck at ~98-105%
        fh = res["face_h"]
        top = res["skin_top"]
        cx = res["face_cx"]
        fw = res["face_w"]
        
        eyes_y = int(top + fh * 0.38)
        left_eye_x = int(cx - fw * 0.24)
        right_eye_x = int(cx + fw * 0.24)
        nose_y = int(top + fh * 0.54)
        cheeks_y = int(top + fh * 0.58)
        left_cheek_x = int(cx - fw * 0.30)
        right_cheek_x = int(cx + fw * 0.30)
        jaw_y = int(top + fh * 0.76)
        left_jaw_x = int(cx - fw * 0.36)
        right_jaw_x = int(cx + fw * 0.36)
        chin_y = int(top + fh * 0.86)
        neck_y = int(top + fh * 0.96)
        hair_y = int(top + fh * 0.12)
        
        print("Anatomical Landmarks:")
        print(f"  Eyes: Y={eyes_y} | Left X={left_eye_x}, Right X={right_eye_x}")
        print(f"  Cheeks: Y={cheeks_y} | Left X={left_cheek_x}, Right X={right_cheek_x}")
        print(f"  Jawline: Y={jaw_y} | Left X={left_jaw_x}, Right X={right_jaw_x}")
        print(f"  Chin: Y={chin_y}, X={cx}")
        print(f"  Neck: Y={neck_y}, X={cx}")
        print(f"  Hair / Forehead: Y={hair_y}, X={cx}")
