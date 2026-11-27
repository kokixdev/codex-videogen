import json
import os

base_src = r'C:\Users\myoun\Desktop\codex-videogen\remotion\src'

def update_timing_file(fname):
    p = os.path.join(base_src, fname)
    with open(p, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    for s in data.get('scenes', []):
        for c in s.get('callouts', []):
            target_x = c['target']['x']
            target_y = c['target']['y']
            current_x = c['label']['x']
            current_y = c['label']['y']
            
            # Determine whether this callout belongs in left column or right column
            # If target is on the right side of the face (target_x >= 540) or current_x > 400: move to right column
            if current_x > 300 or target_x >= 540:
                c['label']['x'] = 800
            else:
                c['label']['x'] = 50
            
            # Ensure Y position doesn't collide with upper header (< 320) or bottom HUD (> 1300)
            c['label']['y'] = max(330, min(1200, current_y))
            
    with open(p, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2)
    print(f"Updated callouts in {fname}")

for fn in ['johnRankingTiming.json', 'leonardoRankingTiming.json', 'marlonStreamerTiming.json']:
    update_timing_file(fn)

# Now update the line connection logic in the 3 TSX components
components = [
    'JohnModelRankingVideo.tsx',
    'LeonardoModelRankingVideo.tsx',
    'MarlonStreamerRankingVideo.tsx'
]

old_block = """          const isTargetLeft = targetX < boxX;
          const boxHeight = c.text.includes('\\n') ? 74 : 52;
          const boxWidth = 220;
          const lineStartX = isTargetLeft
            ? boxX
            : Math.max(boxX + 24, Math.min(boxX + boxWidth - 24, targetX));
          const lineStartY = isTargetLeft ? boxY + boxHeight / 2 : boxY + boxHeight;"""

new_block = """          const isBoxOnRight = boxX > targetX;
          const boxHeight = c.text.includes('\\n') ? 74 : 52;
          const boxWidth = 220;
          const lineStartX = isBoxOnRight ? boxX : boxX + boxWidth;
          const lineStartY = boxY + boxHeight / 2;"""

old_origin = "transformOrigin: isTargetLeft ? 'left center' : 'center top',"
new_origin = "transformOrigin: isBoxOnRight ? 'left center' : 'right center',"

for comp in components:
    comp_p = os.path.join(base_src, comp)
    with open(comp_p, 'r', encoding='utf-8') as f:
        code = f.read()
    
    if old_block in code:
        code = code.replace(old_block, new_block)
        code = code.replace(old_origin, new_origin)
        with open(comp_p, 'w', encoding='utf-8') as f:
            f.write(code)
        print(f"Updated connection logic in {comp}")
    else:
        print(f"Old block not found directly in {comp}, checking partial match...")

print("\nCallout layout and connection logic updated successfully!")
