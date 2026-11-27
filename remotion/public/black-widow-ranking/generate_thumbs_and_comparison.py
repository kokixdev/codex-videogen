import os
import shutil
from PIL import Image

pub_dir = r"C:\Users\myoun\Desktop\codex-videogen\remotion\public\black-widow-ranking"
assets_dir = r"C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup-rank\video 10 - black widow\assets"
os.makedirs(assets_dir, exist_ok=True)

tiers = ['tier_d.png', 'tier_c.png', 'tier_b.png', 'tier_a.png', 'tier_s.png']

def process_assets():
    # 1. Comparison sheet
    images = []
    for t in tiers:
        p = os.path.join(pub_dir, t)
        if not os.path.exists(p):
            print(f"Skipping {t}, not generated yet.")
            return False
        im = Image.open(p).convert('RGBA')
        bg = Image.new('RGBA', im.size, (35, 35, 42, 255))
        comp = Image.alpha_composite(bg, im).convert('RGB')
        images.append(comp.resize((360, 640), Image.Resampling.LANCZOS))

    w, h = images[0].size
    sheet = Image.new('RGB', (w * 5, h))
    for i, im in enumerate(images):
        sheet.paste(im, (i * w, 0))

    comp_path_pub = os.path.join(pub_dir, 'comparison_5_tiers_perfect.jpg')
    comp_path_asset = os.path.join(assets_dir, 'comparison_5_tiers_perfect.jpg')
    sheet.save(comp_path_pub, quality=94)
    sheet.save(comp_path_asset, quality=94)
    print("Saved comparison_5_tiers_perfect.jpg to both folders.")

    # 2. Thumbnails
    for t in tiers:
        p = os.path.join(pub_dir, t)
        im = Image.open(p)
        W, H = im.size
        
        crop_w = int(W * 0.65)
        crop_h = int(crop_w * 1.5)
        left = int((W - crop_w) / 2)
        top = int(H * 0.04)
        right = left + crop_w
        bottom = top + crop_h
        
        cropped = im.crop((left, top, right, bottom))
        thumb = cropped.resize((200, 300), Image.Resampling.LANCZOS)
        
        thumb_name = f"thumb_{t}"
        thumb.save(os.path.join(pub_dir, thumb_name))
        thumb.save(os.path.join(assets_dir, thumb_name))
        print(f"Generated {thumb_name}: size={thumb.size}")

    # 3. Copy full images & audio
    for t in tiers:
        shutil.copy2(os.path.join(pub_dir, t), os.path.join(assets_dir, t))
        print(f"Copied {t} to assets.")

    for f in ['audio.mp3', 'audio.wav', 'audio_16k.wav', 'scarlett_johansson_real_ref.jpg', 'potential-ai-app-icon.png']:
        sp = os.path.join(pub_dir, f)
        if os.path.exists(sp):
            shutil.copy2(sp, os.path.join(assets_dir, f))
            print(f"Copied {f} to assets.")

    print("All Black Widow assets processed and synchronized successfully!")
    return True

if __name__ == '__main__':
    process_assets()
