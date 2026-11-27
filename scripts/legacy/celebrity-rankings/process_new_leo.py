import os
from PIL import Image, ImageOps

leo_images = {
    'tier_d': r'C:\Users\myoun\.gemini\antigravity\brain\95fb0521-5d09-43f4-976a-3907db059ace\tier_d_baseline_1794366464549.jpg',
    'tier_c': r'C:\Users\myoun\.gemini\antigravity\brain\95fb0521-5d09-43f4-976a-3907db059ace\tier_c_skin_cleared_1794366486769.jpg',
    'tier_b': r'C:\Users\myoun\.gemini\antigravity\brain\95fb0521-5d09-43f4-976a-3907db059ace\tier_b_jawline_fixed_1794366514808.jpg',
    'tier_a': r'C:\Users\myoun\.gemini\antigravity\brain\95fb0521-5d09-43f4-976a-3907db059ace\tier_a_eyes_fixed_v2_1794366584410.jpg',
    'tier_s': r'C:\Users\myoun\.gemini\antigravity\brain\95fb0521-5d09-43f4-976a-3907db059ace\tier_s_peak_model_1794366634452.jpg',
}

target_dir = r'C:\Users\myoun\Desktop\codex-videogen\remotion\public\leonardo-model-ranking'
os.makedirs(target_dir, exist_ok=True)

print("Processing new sequential Leonardo assets...")
for tier, src_path in leo_images.items():
    if not os.path.exists(src_path):
        raise FileNotFoundError(f"Missing source file: {src_path}")
    
    im = Image.open(src_path).convert('RGB')
    
    # Fit to vertical 1080x1920 canvas with Lanczos
    im_1080 = ImageOps.fit(im, (1080, 1920), method=Image.Resampling.LANCZOS, centering=(0.5, 0.45))
    
    out_full = os.path.join(target_dir, f"{tier}.png")
    im_1080.save(out_full, format='PNG')
    print(f"  Saved {out_full} ({im_1080.size})")
    
    # Generate 140x160 HUD thumbnail centered around face (x=540, y=550)
    box = (540 - 200, 320, 540 + 200, 320 + int(400 * 160 / 140))
    thumb = im_1080.crop(box).resize((140, 160), Image.Resampling.LANCZOS)
    out_thumb = os.path.join(target_dir, f"thumb_{tier}.png")
    thumb.save(out_thumb, format='PNG')
    print(f"  Saved {out_thumb} ({thumb.size})")

print("New Leonardo assets processed and saved successfully!")
