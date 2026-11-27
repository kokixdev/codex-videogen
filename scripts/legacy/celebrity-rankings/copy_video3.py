import os, shutil

dest = r'C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup-rank\video 3'
render_mp4 = r'C:\Users\myoun\Desktop\codex-videogen\renders\marlon-streamer-ranking.mp4'
tsx_comp = r'C:\Users\myoun\Desktop\codex-videogen\remotion\src\MarlonStreamerRankingVideo.tsx'
captions_json = r'C:\Users\myoun\Desktop\codex-videogen\remotion\src\marlonStreamerCaptions.json'
timing_json = r'C:\Users\myoun\Desktop\codex-videogen\remotion\src\marlonStreamerTiming.json'
public_dir = r'C:\Users\myoun\Desktop\codex-videogen\remotion\public\marlon-streamer-ranking'

shutil.copy2(render_mp4, os.path.join(dest, 'final_render.mp4'))
shutil.copy2(tsx_comp, os.path.join(dest, 'Composition.tsx'))
shutil.copy2(captions_json, os.path.join(dest, 'captions.json'))
shutil.copy2(timing_json, os.path.join(dest, 'timing.json'))

assets_dir = os.path.join(dest, 'assets')
os.makedirs(assets_dir, exist_ok=True)
for item in os.listdir(public_dir):
    s = os.path.join(public_dir, item)
    d = os.path.join(assets_dir, item)
    if os.path.isdir(s):
        shutil.copytree(s, d, dirs_exist_ok=True)
    else:
        shutil.copy2(s, d)

script_content = '''[Hook - D-Tier: 2.0]
Could Marlon actually become a high-fashion runway model? Right now, he's sitting at a 2.0 in D-tier. Heavy camera flash bloat, softer jaw definition, and an untuned casual frame. People say he's cooked... but is he really cooked, or is he just untuned? Let's fix one feature at a time and watch him ascend.

[Fix 1 - C-Tier: 4.5]
Step one: eliminate the nighttime facial water retention. An intense debloating routine and cold plunge clears out the puffiness, revealing clear glass skin. His facial thirds are already snapping into place, jumping him straight to a 4.5 in C-tier.

[Fix 2 - B-Tier: 6.5]
Step two: posture and forward growth. Dropping body fat and locking in proper tongue posture tightens the neck contour and exposes a chiseled jawline. No more round silhouette. Now he's locked in at a 6.5 in B-tier.

[Fix 3 - A-Tier: 8.0]
Step three: eye area dominance. Low straight brows, zero upper eyelid exposure, and an aggressive positive canthal tilt. Those relaxed casual eyes are now piercing hooded hunter eyes. That's an instant jump to an 8.0 in A-tier.

[Fix 4 - S-Tier: 9.8]
Finally, the black-tie aesthetic synergy. A razor-sharp buzzcut fade, diamond studs, tailored black tuxedo lapels, and deep hollow cheekbones. He just unlocked certified red-carpet mogger status. That is a 9.8 in S-tier.

[Summary]
From a 2.0 D-tier to a 9.8 S-tier. Proof that you're never cooked—you're just untuned.

[Outro CTA]
Comment POTENTIAL AI below to scan your facial rating and see how high your features can score.
'''

with open(os.path.join(dest, 'script.txt'), 'w', encoding='utf-8') as f:
    f.write(script_content)

print('Video 3 files copied successfully! Total files in dest:')
for root, dirs, files in os.walk(dest):
    print(root, len(files), 'files')
