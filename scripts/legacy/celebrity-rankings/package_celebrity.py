import os
import shutil
import sys

base_dir = r"C:\Users\myoun\Desktop\codex-videogen"
remotion_dir = os.path.join(base_dir, "remotion")
archive_base = os.path.join(base_dir, "apps", "Potential AI", "Ready to Post Videos", "glowup-rank")

def package(celeb_id, comp_name, folder_name):
    dest_dir = os.path.join(archive_base, folder_name)
    assets_dir = os.path.join(dest_dir, "assets")
    stills_dir = os.path.join(assets_dir, "stills")
    os.makedirs(stills_dir, exist_ok=True)
    
    # 1. Copy final render
    mp4_src = os.path.join(base_dir, "renders", f"{celeb_id}-looksmaxxing-ranking.mp4")
    if os.path.exists(mp4_src):
        shutil.copy2(mp4_src, os.path.join(dest_dir, "final_render.mp4"))
        print(f"Copied final render to {os.path.join(dest_dir, 'final_render.mp4')}")
    else:
        print(f"Warning: {mp4_src} does not exist!")

    # 2. Copy component
    tsx_src = os.path.join(remotion_dir, "src", f"{comp_name}.tsx")
    if os.path.exists(tsx_src):
        shutil.copy2(tsx_src, os.path.join(dest_dir, "Composition.tsx"))
        print("Copied Composition.tsx")

    # 3. Copy captions and timing
    slug = celeb_id.replace('-', '_')
    cap_src = os.path.join(remotion_dir, "src", f"{slug}RankingCaptions.json")
    time_src = os.path.join(remotion_dir, "src", f"{slug}RankingTiming.json")
    if os.path.exists(cap_src):
        shutil.copy2(cap_src, os.path.join(dest_dir, "captions.json"))
        print("Copied captions.json")
    if os.path.exists(time_src):
        shutil.copy2(time_src, os.path.join(dest_dir, "timing.json"))
        shutil.copy2(time_src, os.path.join(assets_dir, "timing.json"))
        print("Copied timing.json")

    # 4. Copy public assets
    pub_dir = os.path.join(remotion_dir, "public", f"{celeb_id}-ranking")
    if os.path.exists(pub_dir):
        for f in os.listdir(pub_dir):
            fp = os.path.join(pub_dir, f)
            if os.path.isfile(fp):
                shutil.copy2(fp, os.path.join(assets_dir, f))
        print("Copied public assets")

    # 5. Copy stills
    pub_stills = os.path.join(pub_dir, "stills")
    if os.path.exists(pub_stills):
        for s in os.listdir(pub_stills):
            sp = os.path.join(pub_stills, s)
            if os.path.isfile(sp):
                shutil.copy2(sp, os.path.join(stills_dir, s))
        print("Copied verification stills")

    print(f"\nSuccessfully packaged {folder_name}!")

if __name__ == "__main__":
    if len(sys.argv) > 3:
        package(sys.argv[1], sys.argv[2], sys.argv[3])
    else:
        package("tom-cruise", "TomCruiseRankingVideo", "video 4 - tom cruise")
