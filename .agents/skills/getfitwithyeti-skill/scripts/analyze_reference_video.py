import sys
import json
import cv2
import numpy as np


def analyze_video(vid_path, out_json):
    cap = cv2.VideoCapture(vid_path)
    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    w = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    h = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

    prev_gray = None
    diffs = []
    for idx in range(total):
        ret, frame = cap.read()
        if not ret:
            break
        gray = cv2.cvtColor(cv2.resize(frame, (160, 90)), cv2.COLOR_BGR2GRAY).astype(np.float32)
        if prev_gray is not None:
            mad = float(np.mean(np.abs(gray - prev_gray)))
            h1 = cv2.calcHist([prev_gray.astype(np.uint8)], [0], None, [32], [0, 256])
            h2 = cv2.calcHist([gray.astype(np.uint8)], [0], None, [32], [0, 256])
            cv2.normalize(h1, h1)
            cv2.normalize(h2, h2)
            corr = float(cv2.compareHist(h1, h2, cv2.HISTCMP_CORREL))
            diffs.append((idx, mad, corr))
        prev_gray = gray

    cuts = [0]
    for idx, mad, corr in diffs:
        if (mad > 18.0 or corr < 0.72) and (idx - cuts[-1] >= max(6, int(fps * 0.25))):
            cuts.append(idx)
    cuts.append(total)

    scenes = []
    for i in range(len(cuts) - 1):
        s, e = cuts[i], cuts[i + 1]
        entry = {
            "scene": i + 1,
            "start_sec": round(s / fps, 3),
            "end_sec": round(e / fps, 3),
            "dur_sec": round((e - s) / fps, 3),
            "start_60": int(round(s * 60.0 / fps)),
            "end_60": int(round(e * 60.0 / fps)),
            "transition": "hard_cut",
            "dx": 0.0,
            "dy": 0.0,
            "zoom_div": 0.0,
        }

        # Optical flow camera motion inside scene
        if e - s >= 4:
            cap.set(cv2.CAP_PROP_POS_FRAMES, s + 1)
            r1, f1 = cap.read()
            cap.set(cv2.CAP_PROP_POS_FRAMES, max(s + 1, e - 2))
            r2, f2 = cap.read()
            if r1 and r2:
                g1 = cv2.cvtColor(cv2.resize(f1, (320, 180)), cv2.COLOR_BGR2GRAY)
                g2 = cv2.cvtColor(cv2.resize(f2, (320, 180)), cv2.COLOR_BGR2GRAY)
                flow = cv2.calcOpticalFlowFarneback(g1, g2, None, 0.5, 3, 15, 3, 5, 1.2, 0)
                yy, xx = np.mgrid[0:180, 0:320]
                rx, ry = (xx - 160.0) / 160.0, (yy - 90.0) / 90.0
                entry["dx"] = round(float(np.median(flow[..., 0])), 2)
                entry["dy"] = round(float(np.median(flow[..., 1])), 2)
                entry["zoom_div"] = round(float(np.mean(flow[..., 0] * rx + flow[..., 1] * ry)), 3)

        # Classify incoming transition around cut
        if i > 0 and 6 <= s <= total - 6:
            win = []
            cap.set(cv2.CAP_PROP_POS_FRAMES, s - 5)
            for _ in range(11):
                ret, fr = cap.read()
                if not ret:
                    break
                win.append(cv2.cvtColor(cv2.resize(fr, (160, 90)), cv2.COLOR_BGR2GRAY).astype(np.float32))
            if len(win) == 11:
                mads = [float(np.mean(np.abs(win[k + 1] - win[k]))) for k in range(10)]
                pk = int(np.argmax(mads))
                pv = mads[pk]
                nb = float(np.mean([mads[k] for k in range(10) if abs(k - pk) in (1, 2)]))
                if nb > 7.5 and pv < 35.0:
                    entry["transition"] = "dissolve"
                elif pv > 45.0 and nb > 4.0:
                    entry["transition"] = "zoom_punch"

        scenes.append(entry)

    cap.release()
    report = {
        "width": w,
        "height": h,
        "fps": round(fps, 3),
        "duration_sec": round(total / fps, 3),
        "scene_count": len(scenes),
        "scenes": scenes,
    }
    with open(out_json, "w") as f:
        json.dump(report, f, indent=2)
    print(f"Analyzed {vid_path}: {w}x{h} @ {fps:.2f}fps, {total/fps:.2f}s, {len(scenes)} scenes -> {out_json}")


if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python3 analyze_reference_video.py <input.mp4> <output.json>")
        sys.exit(1)
    analyze_video(sys.argv[1], sys.argv[2])
