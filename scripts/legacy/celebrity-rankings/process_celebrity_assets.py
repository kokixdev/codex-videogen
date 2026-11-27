import os
import sys
import json
from PIL import Image, ImageOps

def process_celebrity(celeb_id, image_dict):
    """
    image_dict: {
        'tier_d': 'path/to/tier_d.jpg',
        'tier_c': 'path/to/tier_c.jpg',
        'tier_b': 'path/to/tier_b.jpg',
        'tier_a': 'path/to/tier_a.jpg',
        'tier_s': 'path/to/tier_s.jpg'
    }
    """
    target_dir = os.path.join(r'C:\Users\myoun\Desktop\codex-videogen\remotion\public', f'{celeb_id}-ranking')
    os.makedirs(target_dir, exist_ok=True)
    
    print(f"=== Processing assets for {celeb_id} ===")
    for tier in ['tier_d', 'tier_c', 'tier_b', 'tier_a', 'tier_s']:
        src_path = image_dict.get(tier)
        if not src_path or not os.path.exists(src_path):
            raise FileNotFoundError(f"Missing {tier} at path: {src_path}")
        
        im = Image.open(src_path).convert('RGB')
        # Fit to 1080x1920 canvas
        im_1080 = ImageOps.fit(im, (1080, 1920), method=Image.Resampling.LANCZOS, centering=(0.5, 0.45))
        out_full = os.path.join(target_dir, f"{tier}.png")
        im_1080.save(out_full, format='PNG')
        print(f"  Saved {out_full} ({im_1080.size})")
        
        # Crop 140x160 HUD thumbnail centered on face (x=540, y=550)
        box = (540 - 200, 320, 540 + 200, 320 + int(400 * 160 / 140))
        thumb = im_1080.crop(box).resize((140, 160), Image.Resampling.LANCZOS)
        out_thumb = os.path.join(target_dir, f"thumb_{tier}.png")
        thumb.save(out_thumb, format='PNG')
        print(f"  Saved {out_thumb} ({thumb.size})")
    
    print(f"All assets for {celeb_id} processed successfully!\n")

if __name__ == '__main__':
    if len(sys.argv) > 2:
        c_id = sys.argv[1]
        with open(sys.argv[2], 'r', encoding='utf-8') as f:
            imgs = json.load(f)
        process_celebrity(c_id, imgs)
    else:
        print("Usage: python process_celebrity_assets.py <celeb_id> <images_json_path>")
