import os
import shutil

base_archive = r'C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup-rank'
renders_dir = r'C:\Users\myoun\Desktop\codex-videogen\renders'
remotion_src = r'C:\Users\myoun\Desktop\codex-videogen\remotion\src'
remotion_public = r'C:\Users\myoun\Desktop\codex-videogen\remotion\public'

videos = [
    {
        'folder': 'video 1',
        'render': 'marlon-looksmaxxing-ranking.mp4',
        'comp': 'JohnModelRankingVideo.tsx',
        'captions': 'johnRankingCaptions.json',
        'timing': 'johnRankingTiming.json',
        'public': 'john-model-ranking',
        'script': '''[Hook - D-Tier: 2.0]
Could Marlon actually pull off peak male model status? Right now, he's sitting at a 2.0 in D-tier. Recessed jawline, heavy facial bloat, and tired, downward-sloping prey eyes. He's completely cooked... or is he just untuned? Let's fix one flaw at a time and see how far he ascends.

[Fix 1 - C-Tier: 4.5]
Step one: ditch the patchy beard and clear out the active breakouts. A clean barrier reset brings out fresh glass skin. His facial structure is already coming through, jumping him straight to a 4.5 in C-tier.

[Fix 2 - B-Tier: 6.5]
Step two: rebuild the jawline. Proper tongue posture and forward growth tighten up the neck and carve out a razor-sharp jawline. No more mouth-breather silhouette. Now he's locked in at a 6.5 in B-tier.

[Fix 3 - A-Tier: 8.0]
Step three: the eye area. We drop the brow down, get rid of upper eyelid exposure, and lock in a positive canthal tilt. Those tired prey eyes are now hooded hunter eyes with an intense, piercing gaze. That's an instant jump to an 8.0 in A-tier.

[Fix 4 - S-Tier: 9.8]
Finally, the aesthetic synergy. We add high-volume textured hair to balance facial thirds, revealing deep hollow cheekbones and effortless high-fashion symmetry. He just achieved certified mogger status. That is a 9.8 in S-tier.

[Summary]
From a 2.0 D-tier to a 9.8 S-tier. Proof that you're never cooked—you're just untuned.

[Outro CTA]
Comment POTENTIAL AI below to scan your facial rating and see how high your features can score.
'''
    },
    {
        'folder': 'video 2',
        'render': 'leonardo-looksmaxxing-ranking.mp4',
        'comp': 'LeonardoModelRankingVideo.tsx',
        'captions': 'leonardoRankingCaptions.json',
        'timing': 'leonardoRankingTiming.json',
        'public': 'leonardo-model-ranking',
        'script': '''[Hook - D-Tier: 2.0]
Could Leonardo actually pull off peak 90s supermodel status? Right now, he's sitting at a 2.0 in D-tier. Recessed jawline, heavy facial bloat, and tired, downward-sloping prey eyes. He's completely cooked... or is he just untuned? Let's fix one flaw at a time and see how far he ascends.

[Fix 1 - C-Tier: 4.5]
Step one: ditch the patchy beard and strip out the facial water retention. A clean barrier reset and ice debloating brings out fresh glass skin. His facial structure is already coming through, jumping him straight to a 4.5 in C-tier.

[Fix 2 - B-Tier: 6.5]
Step two: rebuild the jawline. Proper tongue posture and forward growth tighten up the neck and carve out a razor-sharp jawline. No more mouth-breather silhouette. Now he's locked in at a 6.5 in B-tier.

[Fix 3 - A-Tier: 8.0]
Step three: the eye area. We drop the brow down, get rid of upper eyelid exposure, and lock in a positive canthal tilt. Those tired prey eyes are now hooded hunter eyes with an intense, piercing gaze. That's an instant jump to an 8.0 in A-tier.

[Fix 4 - S-Tier: 9.8]
Finally, the aesthetic synergy. We add that iconic 90s blonde curtain flow haircut to frame the face, revealing deep hollow cheekbones and effortless high-fashion symmetry. He just achieved certified 90s mogger status. That is a 9.8 in S-tier.

[Summary]
From a 2.0 D-tier to a 9.8 S-tier. Proof that you're never cooked—you're just untuned.

[Outro CTA]
Comment POTENTIAL AI below to scan your facial rating and see how high your features can score.
'''
    },
    {
        'folder': 'video 3',
        'render': 'marlon-streamer-ranking.mp4',
        'comp': 'MarlonStreamerRankingVideo.tsx',
        'captions': 'marlonStreamerCaptions.json',
        'timing': 'marlonStreamerTiming.json',
        'public': 'marlon-streamer-ranking',
        'script': '''[Hook - D-Tier: 2.0]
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
    }
]

for item in videos:
    dest_dir = os.path.join(base_archive, item['folder'])
    os.makedirs(dest_dir, exist_ok=True)
    
    # 1. Copy final render
    src_render = os.path.join(renders_dir, item['render'])
    shutil.copy2(src_render, os.path.join(dest_dir, 'final_render.mp4'))
    
    # 2. Copy source component
    shutil.copy2(os.path.join(remotion_src, item['comp']), os.path.join(dest_dir, 'Composition.tsx'))
    
    # 3. Copy captions and timing
    shutil.copy2(os.path.join(remotion_src, item['captions']), os.path.join(dest_dir, 'captions.json'))
    shutil.copy2(os.path.join(remotion_src, item['timing']), os.path.join(dest_dir, 'timing.json'))
    
    # 4. Copy script text
    with open(os.path.join(dest_dir, 'script.txt'), 'w', encoding='utf-8') as f:
        f.write(item['script'])
    
    # 5. Copy assets (audio, images, thumbnails, stills)
    src_pub = os.path.join(remotion_public, item['public'])
    dst_assets = os.path.join(dest_dir, 'assets')
    os.makedirs(dst_assets, exist_ok=True)
    for entry in os.listdir(src_pub):
        s = os.path.join(src_pub, entry)
        d = os.path.join(dst_assets, entry)
        if os.path.isdir(s):
            shutil.copytree(s, d, dirs_exist_ok=True)
        else:
            shutil.copy2(s, d)
    
    print(f"Updated {item['folder']} ({item['render']}) with Kokoro master audio & render!")

print("\nAll archives updated successfully!")
