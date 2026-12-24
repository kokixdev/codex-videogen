#!/usr/bin/env python3
"""Reject camera-only collage shots before expensive rendering (starter scene.json)."""
import argparse
import json
import math
from pathlib import Path

FIELDS = {
    "x": .18, "y": .18, "z": .20, "rx": .12, "ry": .12,
    "rz": .12, "scale": .11, "curl": .22
}
ENTRY = {"slap", "slide", "rise", "fold"}
EXIT = {"fly", "peel"}

def events(layer, duration):
    """Return substantial *object-space* action intervals, never camera motion."""
    result = []
    if layer.get("role") == "backdrop":
        return result
    for key, modes, default in (("enter", ENTRY, .35), ("exit", EXIT, .4)):
        action = layer.get(key, {})
        if action.get("mode") in modes:
            a = action.get("at", 0 if key == "enter" else duration)
            b = a + action.get("duration", default)
            if b > a and b > 0 and a < duration:
                result.append((max(a, 0), min(b, duration)))
    keys = sorted(layer.get("keyframes", []), key=lambda k: k["t"])
    for field, threshold in FIELDS.items():
        # Sparse channels interpolate only between keys that explicitly specify them.
        channel = [k for k in keys if field in k]
        for a, b in zip(channel, channel[1:]):
            if abs(b[field]-a[field]) >= threshold and b["t"] > a["t"]:
                start, end = max(0, a["t"]), min(duration, b["t"])
                if end > start:
                    result.append((start, end))
    return result

def quiet_gap(intervals, duration):
    end = 0
    gap = 0
    for start, stop in sorted(intervals):
        gap = max(gap, start-end)
        end = max(end, stop)
    return max(gap, duration-end)

def check(config, max_gap=1.4):
    scenes=config["scenes"]
    if not scenes:
        return [], ["No scenes to audit"]
    failures=[]; reports=[]
    for i, scene in enumerate(scenes):
        start=scene["start"]
        end=scenes[i+1]["start"] if i+1 < len(scenes) else config["duration"]
        dur=end-start
        if not math.isfinite(dur) or dur <= 0:
            failures.append(f"Scene {i+1}: invalid timing")
            continue
        moving=[]; intervals=[]
        for j, layer in enumerate(scene["layers"]):
            moves=events(layer,dur)
            if moves:
                moving.append(layer.get("id",layer.get("src",f"layer {j+1}")))
                intervals.extend(moves)
        gap=quiet_gap(intervals,dur)
        reason=str(scene.get("holdReason","")).strip()
        needed=2 if dur >= 1.2 else 1
        if len(moving)<needed:
            failures.append(f"Scene {i+1} @ {start:.2f}s: {len(moving)} independent animated layers; need {needed}. Camera/zoom does not count.")
        if gap > max_gap and not reason:
            failures.append(f"Scene {i+1} @ {start:.2f}s: {gap:.2f}s inactive hold; choreograph object action or document an intentional reveal pause.")
        reports.append({"scene":i+1,"start":start,"duration":round(dur,3),"moving_layers":len(moving),"longest_quiet_gap":round(gap,3),"intentional_hold":reason})
    return reports, failures

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("scene",type=Path)
    p.add_argument("--max-gap",type=float,default=1.4)
    args=p.parse_args()
    config=json.loads(args.scene.read_text())
    reports,failures=check(config,args.max_gap)
    print(json.dumps(reports,indent=2))
    if failures:
        print("\n".join(failures))
        return 1
    print("Object-motion audit passed; inspect rendered action strips and joins as a separate visual gate.")
    return 0
if __name__=="__main__":
    raise SystemExit(main())
