#!/usr/bin/env python3
"""Validate a reusable episode spec and write one original SVG component preview."""
import argparse
from fractions import Fraction
import json
from math import hypot, pi, sin
from pathlib import Path
from sys import stdout

from components import (Droplet, arm_joint, dial, focus_label, fmt, label, periodic_time,
                        smoother, sweat, trace, validate_svg)

MODES = frozenset({"hook", "mechanism", "evidence", "payoff", "return", "demo"})


def validate_spec(data):
    fps, phone = data["master_fps"], data["phone_fps"]
    dur = Fraction(str(data["duration"]))
    if type(fps) is not int or type(phone) is not int or not 1 <= phone <= fps <= 240:
        raise ValueError("invalid rates")
    if fps % phone or dur <= 0 or (fps*dur).denominator != 1 or (phone*dur).denominator != 1:
        raise ValueError("duration/rates cannot produce exact integer derivative samples")
    n = int(fps*dur)
    dims = data["master_size"]
    if len(dims) != 2 or any(type(v) is not int or v < 90 or v % 2 for v in dims) or dims[0]*16 != dims[1]*9:
        raise ValueError("expected even portrait 9:16 dimensions")
    previous, identifiers, events = 0, set(), set()
    for beat in data["beats"]:
        a, b = beat["start_frame"], beat["end_frame"]
        name = beat["id"]
        if (type(a) is not int or type(b) is not int or a != previous or
                not a < b <= n or beat["role"] not in MODES or not beat["intent"].strip() or name in identifiers):
            raise ValueError("beats must have unique IDs and cover contiguous [0,N) spans")
        identifiers.add(name)
        previous = b
        for cue in beat.get("cues", []):
            f = cue["frame"]
            tag = cue["id"]
            if (type(f) is not int or not a <= f < b or f % (fps//phone)
                    or tag in events or not cue["visual"].strip()):
                raise ValueError("cue must name an actual visual on a shared native/phone boundary")
            events.add(tag)
    if previous != n:
        raise ValueError("beats don't cover the selected runtime")
    loop = data["loop"]
    if loop.get("end_exclusive") != n or not loop["match_through_boundary"] or loop["mode"] not in {"visual", "visual-and-semantic"}:
        raise ValueError("spec needs an explicit exclusive endpoint and seam match plan")
    return dur


def shoulder(t):
    return 393+8*sin(2*pi*t), 980+18*sin(2*pi*t+.28)


def head(t):
    return 426+10*sin(2*pi*t+.15), 845+18*sin(2*pi*t+.41)


def stage_svg(t, period):
    t = periodic_time(t, period)
    # Generic mechanical study, not the user's character or exercise art.
    sx, sy = shoulder(t)
    hx, hy = head(t)
    foot, contact = (531, 1378), (623, 1148)
    ex, ey = arm_joint((sx,sy), contact, 170, 145, -1)
    outline = (f'<path d="M{fmt(hx)} {fmt(hy+40)} L{fmt(sx)} {fmt(sy)} '
               f'L485 1161 605 1247 {foot[0]} {foot[1]} L571 {foot[1]}" fill="none" '
               'stroke="#F2F5FA" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
               f'<path d="M{fmt(sx)} {fmt(sy)} L{fmt(ex)} {fmt(ey)} L{contact[0]} {contact[1]}" '
               'fill="none" stroke="#6BC0FF" stroke-width="5" stroke-linecap="round"/>')
    beads = sweat(t, head, (Droplet(.72,.8,41,110,-9,4.8),Droplet(1.51,.94,61,126,8,3.6)))
    anim = dial("elapsed", 751, 846, 81, 30*smoother((t-.32)/3.4), 30)
    reveal = smoother((t-.18)/.52)*smoother((period-t-.2)/.62)
    chart, marker = trace([(272,1530),(440,1512),(550,1470),(700,1435)],smoother((t-1)/2.05),color="#3B9EFF")
    chart += f'<circle cx="{fmt(marker[0])}" cy="{fmt(marker[1])}" r="4" fill="#F2F5FA"/>'
    rule = '<path d="M220 1381 L856 1381" fill="none" stroke="#454856" stroke-width="2"/>'
    heading = label("VECTOR MOTION FIXTURE",540,332,45)
    sub = focus_label("local-focus","CONTACT • TRACE • TIMER",540,393,4*(1-smoother(t/.75)),30,"#6BC0FF")
    caption = label("Demonstration only · not BlueMaxx artwork",540,1772,31)
    result = (f'<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">'
              f'<rect width="1080" height="1920" fill="#000000"/>{heading}{caption}{rule}{outline}'
              f'<circle cx="{fmt(hx)}" cy="{fmt(hy)}" r="47" fill="#050608" stroke="#F2F5FA" stroke-width="5"/>'
              f'{beads}<g opacity="{fmt(reveal)}">{sub}{anim}{chart}</g></svg>')
    validate_svg(result)
    return result


def seam_report(duration, fps):
    # This analytic fixture uses full 1Hz periods. Production can use a general C1 bridge.
    period = float(duration)
    if duration.denominator != 1:
        raise ValueError("the demo uses a full 1Hz phase period; author a C1 bridge for other lengths")
    dt = 1/fps
    wrapped = [shoulder(period-dt), shoulder(0), shoulder(dt)]
    v_left = [(b-a)/dt for a,b in zip(wrapped[0],wrapped[1])]
    v_right = [(b-a)/dt for a,b in zip(wrapped[1],wrapped[2])]
    endpoint_error = hypot(*(b-a for a,b in zip(shoulder(0),shoulder(period))))
    actual_steps = [hypot(*(b-a for a,b in zip(i,j))) for i,j in zip(wrapped,wrapped[1:])]
    if endpoint_error > 1e-8 or min(actual_steps) <= 0:
        raise ValueError("nonperiodic or frozen demo seam")
    svgs = [stage_svg(t,period) for t in (period-dt,0,dt)]
    if len(set(svgs)) != 3:
        raise ValueError("fixture requires natural distinct nearby seam samples")
    return {
        "demo_only": True, "fps": fps, "duration": str(duration), "end_exclusive": int(duration*fps),
        "pose_endpoint_error_source_px": endpoint_error, "source_seam_steps_px": actual_steps,
        "pre_post_finite_difference_velocity_px_s": [v_left, v_right],
        "near_seam_nonnil_unique_source_frames": 3,
        "next": "Verify the actual encoded loop, not just this synthetic SVG source check.",
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("spec", type=Path)
    options = parser.add_mutually_exclusive_group(required=True)
    options.add_argument("--frame", type=int)
    options.add_argument("--seam", action="store_true")
    args = parser.parse_args()
    data = json.loads(args.spec.read_text(encoding="utf-8"))
    duration = validate_spec(data)
    if data.get("fixture") != "vector-motion-demo":
        parser.error("the starter previews only its own generic fixture; author a project render adapter")
    fps = data["master_fps"]
    if args.seam:
        print(json.dumps(seam_report(duration,fps),indent=2))
    else:
        if not 0 <= args.frame < fps*duration:
            parser.error("requested frame lies outside [0, N)")
        stdout.write(stage_svg(args.frame/fps,float(duration))+"\n")


if __name__ == "__main__":
    main()
