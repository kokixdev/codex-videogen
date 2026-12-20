import os
import math
import subprocess
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1080, 1920, 60


def load_font(size, bold=True):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for p in candidates:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def hex_rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4))


def clamp(v, lo, hi):
    return max(lo, min(hi, v))


def lerp(a, b, t):
    return a + (b - a) * t


def ease_out_cubic(t):
    return 1.0 - (1.0 - clamp(t, 0.0, 1.0)) ** 3


def ease_in_out_cubic(t):
    t = clamp(t, 0.0, 1.0)
    return 4 * t * t * t if t < 0.5 else 1 - ((-2 * t + 2) ** 3) / 2


def ease_out_expo(t):
    t = clamp(t, 0.0, 1.0)
    return 1.0 if t >= 1.0 else 1.0 - (2.0 ** (-10.0 * t))


def ease_out_back(t, s=2.2):
    x = clamp(t, 0.0, 1.0) - 1.0
    return 1.0 + (s + 1.0) * (x ** 3) + s * (x ** 2)


def open_ffmpeg(out_mp4, audio_path, fps=FPS, w=W, h=H):
    os.makedirs(os.path.dirname(out_mp4), exist_ok=True)
    return subprocess.Popen(
        [
            "ffmpeg", "-y", "-v", "error",
            "-f", "rawvideo", "-vcodec", "rawvideo",
            "-s", f"{w}x{h}", "-pix_fmt", "rgb24", "-r", str(fps), "-i", "-",
            "-i", audio_path,
            "-map", "0:v:0", "-map", "1:a:0",
            "-c:v", "libx264", "-preset", "fast", "-crf", "17", "-pix_fmt", "yuv420p",
            "-c:a", "aac", "-b:a", "128k",
            "-shortest", "-movflags", "+faststart",
            out_mp4,
        ],
        stdin=subprocess.PIPE,
    )


def remove_white_bg_to_box(path, target_w=640, target_h=640, headroom_ratio=0.94):
    """Flood-fill exterior white background with FLOODFILL_FIXED_RANGE and connected-component cleanup."""
    bgr = cv2.imread(path, cv2.IMREAD_COLOR)
    if bgr is None:
        raise FileNotFoundError(f"Could not read image: {path}")
    h, w = bgr.shape[:2]
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    mask = np.zeros((h + 2, w + 2), np.uint8)
    work = bgr.copy()
    seeds = [
        (0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1),
        (w // 2, 0), (0, h // 2), (w - 1, h // 2),
    ]
    for sx, sy in seeds:
        if gray[sy, sx] > 230:
            cv2.floodFill(
                work, mask, (sx, sy), (0, 255, 0), (18, 18, 18), (18, 18, 18),
                flags=4 | (255 << 8) | cv2.FLOODFILL_MASK_ONLY | cv2.FLOODFILL_FIXED_RANGE,
            )

    fg = (~(mask[1:-1, 1:-1] > 0)).astype(np.uint8)
    num_labels, labels, stats, _ = cv2.connectedComponentsWithStats(fg, connectivity=8)
    clean_fg = np.zeros_like(fg)
    if num_labels > 1:
        max_area = int(np.max(stats[1:, cv2.CC_STAT_AREA]))
        for i in range(1, num_labels):
            if stats[i, cv2.CC_STAT_AREA] >= max(500, int(max_area * 0.015)):
                clean_fg[labels == i] = 255

    alpha = cv2.GaussianBlur(clean_fg, (3, 3), 0.7)
    alpha[(gray > 240) & (alpha < 210)] = 0

    ys, xs = np.where(alpha > 20)
    if len(xs) == 0:
        raise RuntimeError(f"Empty foreground extracted for {path}")
    y0, y1 = max(0, int(ys.min()) - 4), min(h, int(ys.max()) + 4)
    x0, x1 = max(0, int(xs.min()) - 4), min(w, int(xs.max()) + 4)

    rgb = cv2.cvtColor(bgr[y0:y1, x0:x1], cv2.COLOR_BGR2RGB)
    pil_fg = Image.fromarray(np.dstack([rgb, alpha[y0:y1, x0:x1]]), "RGBA")

    fw, fh = pil_fg.size
    scale = min((target_w * 0.96) / fw, (target_h * headroom_ratio) / fh)
    nw, nh = int(fw * scale), int(fh * scale)
    pil_rs = pil_fg.resize((nw, nh), Image.LANCZOS)

    canvas = Image.new("RGBA", (target_w, target_h), (0, 0, 0, 0))
    canvas.paste(pil_rs, ((target_w - nw) // 2, target_h - nh), pil_rs)
    return canvas


def remove_white_bg_to_square(path, target_size=640, headroom_ratio=0.94):
    return remove_white_bg_to_box(path, target_size, target_size, headroom_ratio=headroom_ratio)


def make_rounded_icon(img_path, size=164, radius=38):
    im = Image.open(img_path).convert("RGBA").resize((size, size), Image.LANCZOS)
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=255)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(im, (0, 0), mask)
    return out


def make_holo_rect(w, h, r, phase=0.0):
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    u = (xx / max(1, w) * 0.75 + yy / max(1, h) * 0.45 + phase) % 1.0
    stops = np.array(
        [[255, 130, 198], [255, 206, 118], [126, 245, 188], [116, 196, 255], [198, 132, 255], [255, 130, 198]],
        dtype=np.float32,
    )
    scaled = u * (len(stops) - 1)
    idx0 = np.floor(scaled).astype(int)
    frac = (scaled - idx0)[..., None]
    rgb = (stops[idx0] * (1.0 - frac) + stops[idx0 + 1] * frac).astype(np.uint8)
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, w - 1, h - 1], radius=r, fill=255)
    out = Image.fromarray(rgb, "RGB").convert("RGBA")
    out.putalpha(mask)
    return out


def make_holo_circle(diameter, phase=0.0):
    rect = make_holo_rect(diameter, diameter, diameter // 2, phase=phase)
    mask = Image.new("L", (diameter, diameter), 0)
    ImageDraw.Draw(mask).ellipse([0, 0, diameter - 1, diameter - 1], fill=255)
    rect.putalpha(mask)
    return rect


def draw_cockroach(frame, x, y, angle_rad, t):
    """Render realistic scurrying cockroach with animated gait, shadow, and twitching antennae."""
    sw, sh = 180, 120
    ro = Image.new("RGBA", (sw, sh), (0, 0, 0, 0))
    rd = ImageDraw.Draw(ro)
    cx, cy = sw // 2, sh // 2
    rd.ellipse([cx - 34, cy - 12, cx + 30, cy + 20], fill=(0, 0, 0, 38))
    leg_specs = [
        (-16, -8, -32, -26, -42, -34, 0.0), (-2, -10, -4, -30, 6, -38, math.pi), (14, -8, 26, -24, 38, -28, 0.0),
        (-16, 8, -32, 26, -42, 34, math.pi), (-2, 10, -4, 30, 6, 38, 0.0), (14, 8, 26, 24, 38, 28, math.pi),
    ]
    gait = t * 56.0
    for bx, by, mx, my, ex, ey, ph in leg_specs:
        sway = math.sin(gait + ph) * 6.5
        rd.line([(cx + bx, cy + by), (cx + mx + sway * 0.5, cy + my), (cx + ex + sway, cy + ey)], fill=(48, 24, 12, 240), width=2)
    tw1, tw2 = math.sin(t * 28.0) * 5.0, math.cos(t * 24.0) * 5.0
    rd.line([(cx + 26, cy - 4), (cx + 52, cy - 18 + tw1), (cx + 78, cy - 26 + tw1 * 1.4)], fill=(58, 28, 14, 220), width=2)
    rd.line([(cx + 26, cy + 4), (cx + 52, cy + 18 + tw2), (cx + 78, cy + 26 + tw2 * 1.4)], fill=(58, 28, 14, 220), width=2)
    rd.line([(cx - 30, cy - 3), (cx - 40, cy - 8)], fill=(48, 22, 10, 220), width=2)
    rd.line([(cx - 30, cy + 3), (cx - 40, cy + 8)], fill=(48, 22, 10, 220), width=2)
    rd.ellipse([cx - 32, cy - 13, cx + 18, cy + 13], fill=(92, 42, 18, 255), outline=(44, 18, 8, 255), width=2)
    rd.line([(cx - 24, cy), (cx + 12, cy)], fill=(54, 22, 8, 190), width=2)
    rd.ellipse([cx - 20, cy - 9, cx + 6, cy - 2], fill=(148, 84, 44, 170))
    rd.ellipse([cx + 8, cy - 10, cx + 26, cy + 10], fill=(64, 28, 12, 255), outline=(34, 14, 6, 255), width=2)
    rd.ellipse([cx + 14, cy - 6, cx + 22, cy - 1], fill=(134, 76, 40, 160))
    rd.ellipse([cx + 23, cy - 5, cx + 30, cy + 5], fill=(42, 18, 8, 255))
    rot = ro.rotate(-math.degrees(angle_rad), resample=Image.BICUBIC, expand=True)
    frame.paste(rot, (int(x - rot.width // 2), int(y - rot.height // 2)), rot)


def draw_sparkle(d, cx, cy, size, col):
    d.line([(cx - size, cy), (cx + size, cy)], fill=col, width=2)
    d.line([(cx, cy - size), (cx, cy + size)], fill=col, width=2)


def build_audit_strip(frames_list, out_png, pw=360, ph=640):
    """Build a 3-panel visual audit strip with 2px gray dividers."""
    n = len(frames_list)
    strip = Image.new("RGB", (pw * n + 2 * (n - 1), ph), (180, 184, 190))
    for i, fr in enumerate(frames_list):
        strip.paste(fr.resize((pw, ph), Image.LANCZOS), (i * (pw + 2), 0))
    os.makedirs(os.path.dirname(out_png), exist_ok=True)
    strip.save(out_png)
    return out_png
