import cv2
import os

def test_detect():
    folders = [
        "leonardo-model-ranking",
        "tom-cruise-ranking",
        "angelina-jolie-ranking",
        "patrick-bateman-ranking",
        "tony-stark-ranking",
    ]
    
    face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    eye_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_eye.xml')

    for folder in folders:
        img_path = rf"C:\Users\myoun\Desktop\codex-videogen\remotion\public\{folder}\tier_d.png"
        if not os.path.exists(img_path):
            print(f"File missing: {img_path}")
            continue
        
        img = cv2.imread(img_path)
        h, w = img.shape[:2]
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        
        faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(200, 200))
        print(f"\n=== {folder} ({w}x{h}) ===")
        print(f"Detected {len(faces)} face(s)")
        
        for (fx, fy, fw, fh) in faces:
            # Face center
            fcx = fx + fw // 2
            fcy = fy + fh // 2
            print(f"Face Box: x={fx}, y={fy}, w={fw}, h={fh} | Center=({fcx}, {fcy})")
            
            # Detect eyes within face
            face_roi_gray = gray[fy:fy+fh, fx:fx+fw]
            eyes = eye_cascade.detectMultiScale(face_roi_gray, scaleFactor=1.1, minNeighbors=4, minSize=(30, 30))
            print(f"Detected {len(eyes)} eye(s) inside face ROI:")
            for (ex, ey, ew, eh) in eyes:
                abs_ex = fx + ex + ew // 2
                abs_ey = fy + ey + eh // 2
                print(f"  Eye center: ({abs_ex}, {abs_ey})")
                
            # Compute canonical anatomical landmarks from face bounding box:
            # Forehead/Hair: y ~ fy + int(fh * 0.15), x = fcx
            # Left Eye (viewer's left / subject's right): x ~ fx + int(fw * 0.32), y ~ fy + int(fh * 0.38)
            # Right Eye (viewer's right / subject's left): x ~ fx + int(fw * 0.68), y ~ fy + int(fh * 0.38)
            # Nose Tip: x = fcx, y ~ fy + int(fh * 0.55)
            # Left Cheek: x ~ fx + int(fw * 0.25), y ~ fy + int(fh * 0.60)
            # Right Cheek: x ~ fx + int(fw * 0.75), y ~ fy + int(fh * 0.60)
            # Mouth / Lips: x = fcx, y ~ fy + int(fh * 0.75)
            # Jawline / Gonial Angle (left): x ~ fx + int(fw * 0.18), y ~ fy + int(fh * 0.82)
            # Jawline / Gonial Angle (right): x ~ fx + int(fw * 0.82), y ~ fy + int(fh * 0.82)
            # Chin tip: x = fcx, y ~ fy + int(fh * 0.94)
            # Neck / Submental: x = fcx, y ~ fy + int(fh * 1.08)
            
            print("Computed Anatomical Coordinates:")
            print(f"  Forehead/Hair: ({fcx}, {fy + int(fh * 0.15)})")
            print(f"  Eyes: Left=({fx + int(fw * 0.32)}, {fy + int(fh * 0.38)}), Right=({fx + int(fw * 0.68)}, {fy + int(fh * 0.38)})")
            print(f"  Nose: ({fcx}, {fy + int(fh * 0.55)})")
            print(f"  Cheeks: Left=({fx + int(fw * 0.25)}, {fy + int(fh * 0.60)}), Right=({fx + int(fw * 0.75)}, {fy + int(fh * 0.60)})")
            print(f"  Jawline: Left=({fx + int(fw * 0.18)}, {fy + int(fh * 0.82)}), Right=({fx + int(fw * 0.82)}, {fy + int(fh * 0.82)})")
            print(f"  Chin: ({fcx}, {fy + int(fh * 0.94)})")
            print(f"  Neck: ({fcx}, {fy + int(fh * 1.08)})")

if __name__ == "__main__":
    test_detect()
