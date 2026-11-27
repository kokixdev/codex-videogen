import os
from PIL import Image, ImageOps

leo_images = {
    'tier_d': r'C:\Users\myoun\.gemini\antigravity\brain\95fb0521-5d09-43f4-976a-3907db059ace\tier_d_baseline_1794343628858.jpg',
    'tier_c': r'C:\Users\myoun\.gemini\antigravity\brain\95fb0521-5d09-43f4-976a-3907db059ace\tier_c_skin_cleared_1794343682511.jpg',
    'tier_b': r'C:\Users\myoun\.gemini\antigravity\brain\95fb0521-5d09-43f4-976a-3907db059ace\tier_b_jawline_fixed_1794343715046.jpg',
    'tier_a': r'C:\Users\myoun\.gemini\antigravity\brain\95fb0521-5d09-43f4-976a-3907db059ace\tier_a_eyes_fixed_1794343753474.jpg',
    'tier_s': r'C:\Users\myoun\.gemini\antigravity\brain\95fb0521-5d09-43f4-976a-3907db059ace\tier_s_peak_model_1794343803882.jpg',
}

marlon_images = {
    'tier_d': r'C:\Users\myoun\.gemini\antigravity\brain\95fb0521-5d09-43f4-976a-3907db059ace\tier_d_baseline_1794343641750.jpg',
    'tier_c': r'C:\Users\myoun\.gemini\antigravity\brain\95fb0521-5d09-43f4-976a-3907db059ace\tier_c_skin_cleared_1794343674721.jpg',
    'tier_b': r'C:\Users\myoun\.gemini\antigravity\brain\95fb0521-5d09-43f4-976a-3907db059ace\tier_b_jawline_fixed_1794343710538.jpg',
    'tier_a': r'C:\Users\myoun\.gemini\antigravity\brain\95fb0521-5d09-43f4-976a-3907db059ace\tier_a_eyes_fixed_1794343739510.jpg',
    'tier_s': r'C:\Users\myoun\.gemini\antigravity\brain\95fb0521-5d09-43f4-976a-3907db059ace\tier_s_peak_model_1794343774052.jpg',
}

def process_model(model_name, image_map, target_dir):
    print(f"\nProcessing {model_name} into {target_dir}...")
    os.makedirs(target_dir, exist_ok=True)
    
    for tier, src_path in image_map.items():
        if not os.path.exists(src_path):
            raise FileNotFoundError(f"Missing source file: {src_path}")
        
        im = Image.open(src_path).convert('RGB')
        
        # Fit to vertical 1080x1920 canvas
        # Image is 9:16 already (e.g. 768x1376 or 1080x1920)
        # Resize to 1080x1920 using high quality Lanczos
        im_1080 = ImageOps.fit(im, (1080, 1920), method=Image.Resampling.LANCZOS, centering=(0.5, 0.45))
        
        out_full = os.path.join(target_dir, f"{tier}.png")
        im_1080.save(out_full, format='PNG')
        print(f"  Saved {out_full} ({im_1080.size})")
        
        # Generate 140x160 HUD thumbnail centered around eye/face area (x=540, y=550)
        # Face box in 1080x1920
        box = (540 - 200, 320, 540 + 200, 320 + int(400 * 160 / 140))
        thumb = im_1080.crop(box).resize((140, 160), Image.Resampling.LANCZOS)
        out_thumb = os.path.join(target_dir, f"thumb_{tier}.png")
        thumb.save(out_thumb, format='PNG')
        print(f"  Saved {out_thumb} ({thumb.size})")

def main():
    base_dir = r"C:\Users\myoun\Desktop\codex-videogen"
    leo_dir = os.path.join(base_dir, "remotion", "public", "leonardo-model-ranking")
    marlon_dir = os.path.join(base_dir, "remotion", "public", "marlon-streamer-ranking")
    
    process_model("Leonardo", leo_images, leo_dir)
    process_model("Marlon Streamer", marlon_images, marlon_dir)
    print("\nAll model assets successfully processed and saved to Remotion public dirs!")

if __name__ == "__main__":
    main()
