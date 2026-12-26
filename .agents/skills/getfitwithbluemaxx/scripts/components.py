"""Reusable original BlueMaxx-style vector components; no external assets.

Keep vector state, physical contacts and section time separate. Public helpers
contain no owner's private figure. Values are logical source pixels/seconds.
"""
from dataclasses import dataclass
from math import atan2, cos, dist, floor, hypot, isfinite, pi, sin, sqrt
import re
import xml.etree.ElementTree as ET
from xml.sax.saxutils import escape, quoteattr

NS = "http://www.w3.org/2000/svg"
XLINK = "http://www.w3.org/1999/xlink"
ID = re.compile(r"[A-Za-z_][A-Za-z0-9_.:-]*\Z")
COLOR = re.compile(r"(?:#[0-9a-fA-F]{3}|#[0-9a-fA-F]{6}|none)\Z")
REF = re.compile(r"url\(\s*#([A-Za-z_][A-Za-z0-9_.:-]*)\s*\)", re.I)
PATH_DATA = re.compile(r"[MmLlHhVvCcSsQqTtAaZz0-9eE.,+\-\s]+\Z")
TAGS = frozenset({
    "svg", "defs", "g", "path", "rect", "circle", "ellipse", "line", "polyline",
    "polygon", "text", "tspan", "title", "desc", "clipPath", "mask", "use",
    "linearGradient", "radialGradient", "stop", "filter", "feGaussianBlur",
})


def number(value):
    out = float(value)
    if not isfinite(out):
        raise ValueError("non-finite vector value")
    return out


def fmt(value):
    v = f"{number(value):.5f}".rstrip("0").rstrip(".")
    return "0" if v in {"", "-0"} else v


def clamp(value, low=0.0, high=1.0):
    return min(number(high), max(number(low), number(value)))


def smoother(value):
    x = clamp(value)
    return x*x*x*(10+x*(-15+6*x))


def mix(a, b, phase):
    return number(a)+(number(b)-number(a))*number(phase)


def periodic_time(t, period):
    period = number(period)
    if period <= 0:
        raise ValueError("loop period must be positive")
    return number(t) % period


def hermite(t, duration, start, end, start_vel=0.0, end_vel=0.0):
    """Value AND velocity are constrained at both ends, in seconds."""
    duration = number(duration)
    if duration <= 0:
        raise ValueError("bridge duration must be positive")
    x = clamp(number(t)/duration)
    a, b, v0, v1 = map(number, (start, end, start_vel, end_vel))
    return ((2*x**3-3*x*x+1)*a + (x**3-2*x*x+x)*duration*v0
            + (-2*x**3+3*x*x)*b + (x**3-x*x)*duration*v1)


def arm_joint(anchor, contact, upper_len, lower_len, bend=1):
    """One stable branch of two-bone IK. Intentionally reject unreachable contacts."""
    x, y = map(number, anchor)
    bx, by = map(number, contact)
    a, b = number(upper_len), number(lower_len)
    d = hypot(bx-x, by-y)
    if bend not in {-1, 1} or min(a, b) <= 0 or d <= 1e-9 or not abs(a-b) <= d <= a+b:
        raise ValueError("unreachable two-bone endpoint or invalid bend branch")
    ux, uy = (bx-x)/d, (by-y)/d
    n = (a*a-b*b+d*d)/(2*d)
    k = bend*sqrt(max(0.0, a*a-n*n))
    return x+ux*n-uy*k, y+uy*n+ux*k


def _id(value):
    if not isinstance(value, str) or not ID.fullmatch(value):
        raise ValueError("invalid SVG identifier")
    return value


def _color(value):
    if not isinstance(value, str) or not COLOR.fullmatch(value):
        raise ValueError("use explicit paint, not URL/CSS")
    return value


def _path(value):
    if not isinstance(value, str) or not PATH_DATA.fullmatch(value):
        raise ValueError("expected raw path data")
    return quoteattr(value)


def _pt(x, y):
    return f"{fmt(x)} {fmt(y)}"


def label(text, x, y, size=32, fill="#F2F5FA"):
    return (f'<text x="{fmt(x)}" y="{fmt(y)}" text-anchor="middle" '
            f'font-family="Inter, sans-serif" font-size="{fmt(size)}" '
            f'font-weight="700" fill="{_color(fill)}">{escape(str(text))}</text>')


def focus_label(uid, text, x, y, amount, size=32, fill="#F2F5FA"):
    """Local horizontal blur only on the secondary label. No whole-canvas filter."""
    uid = _id(uid)
    amount = clamp(amount, 0, 6)
    content = label(text, x, y, size, fill)
    if amount < 0.01:
        return content
    return (f'<defs><filter id="{uid}" x="-30%" width="160%" y="-30%" height="160%">'
            f'<feGaussianBlur stdDeviation="{fmt(amount)} {fmt(amount*.22)}"/>'
            f'</filter></defs><g filter="url(#{uid})">{content}</g>')


def _clock_text(n):
    n = max(0, int(n))
    return f"{n//60}:{n%60:02d}"


def roller(uid, x, baseline, value, width=112, size=38, as_clock=False):
    """Scroll adjacent measured values behind a fixed-size local window."""
    uid = _id(uid)
    x, baseline, value, width, size = map(number, (x, baseline, value, width, size))
    if value < 0 or width <= 0 or size <= 0:
        raise ValueError("invalid roller")
    lower, phase = floor(value), smoother(value-floor(value))
    gap = size*1.30
    stringify = _clock_text if as_clock else str
    return (f'<defs><clipPath id="{uid}"><rect x="{fmt(x-width/2)}" y="{fmt(baseline-size)}" '
            f'width="{fmt(width)}" height="{fmt(size*1.25)}"/></clipPath></defs>'
            f'<g clip-path="url(#{uid})">{label(stringify(lower), x, baseline-phase*gap, size)}'
            f'{label(stringify(lower+1), x, baseline+(1-phase)*gap, size)}</g>')


def dial(uid, x, y, radius, elapsed, target, color="#3B9EFF", digits=True):
    """A single elapsed clock controls roll, hand angle and arc fraction."""
    uid = _id(uid)
    x, y, r, elapsed, target = map(number, (x, y, radius, elapsed, target))
    if min(r, target) <= 0 or elapsed < 0:
        raise ValueError("invalid timing dial")
    shown = min(elapsed, target)
    q = shown/target
    angle = 2*pi*q-pi/2
    ex, ey = x+r*.73*cos(angle), y+r*.73*sin(angle)
    p = (f'<circle cx="{fmt(x)}" cy="{fmt(y)}" r="{fmt(r)}" fill="none" stroke="#474B55" stroke-width="2"/>'
         f'<circle cx="{fmt(x)}" cy="{fmt(y)}" r="{fmt(r)}" pathLength="100" fill="none" '
         f'stroke="{_color(color)}" stroke-width="3" stroke-dasharray="{fmt(q*100)} 100" '
         f'transform="rotate(-90 {fmt(x)} {fmt(y)})"/>'
         f'<path d="M{_pt(x,y)} L{_pt(ex,ey)}" fill="none" stroke="{_color(color)}" stroke-width="2"/>')
    if digits:
        p += roller(uid+"-roller", x, y+r+46, shown, width=max(96, r*2), as_clock=True)
    return p


@dataclass(frozen=True)
class Droplet:
    launch: float
    duration: float
    dx: float
    dy: float
    drift: float
    size: float
    opacity: float = 0.7


def sweat(t, anchor, events, color="#6BC0FF"):
    """Anchor(t) gives the moving local forehead; falling drops detach at launch."""
    t = number(t)
    result = []
    for e in events:
        if e.duration <= 0 or e.size <= 0:
            raise ValueError("droplet duration and size must be positive")
        p = (t-e.launch)/e.duration
        if not 0 <= p < 1:
            continue
        al = clamp(e.opacity)*smoother(p/.16)*smoother((1-p)/.35)
        ax, ay = anchor(e.launch)
        x, y = ax+e.dx*p+e.drift*sin(pi*p), ay+e.dy*p*p
        r = e.size*(1-.35*p)
        result.append(f'<ellipse cx="{fmt(x)}" cy="{fmt(y)}" rx="{fmt(r*.7)}" ry="{fmt(r)}" '
                      f'fill="{_color(color)}" opacity="{fmt(al)}"/>')
    return "".join(result)


def clipped_fill(uid, region_path, fill_path, color="#3B9EFF", opacity=0.70):
    uid = _id(uid)
    return (f'<defs><clipPath id="{uid}"><path d={_path(region_path)}/></clipPath></defs>'
            f'<path d={_path(fill_path)} fill="{_color(color)}" opacity="{fmt(clamp(opacity))}" '
            f'clip-path="url(#{uid})"/>')


def trace(points, phase, color="#6BC0FF", width=2):
    """Draw a polyline by arc length, preserving the real marker position."""
    points = [tuple(map(number, p)) for p in points]
    if len(points) < 2:
        raise ValueError("need at least two distinct points")
    lengths = [dist(a, b) for a, b in zip(points, points[1:])]
    total = sum(lengths)
    if total <= 0:
        raise ValueError("trace is degenerate")
    remain = clamp(phase)*total
    drawn = [points[0]]
    for (a, b), length in zip(zip(points, points[1:]), lengths):
        if remain >= length:
            drawn.append(b)
            remain -= length
        else:
            q = remain/length
            drawn.append((mix(a[0], b[0], q), mix(a[1], b[1], q)))
            break
    line = ' '.join(_pt(x, y) for x, y in drawn)
    return (f'<polyline points="{line}" fill="none" stroke="{_color(color)}" '
            f'stroke-width="{fmt(width)}" stroke-linecap="round" stroke-linejoin="round"/>', drawn[-1])


def validate_svg(svg):
    """Source purity check, not general sanitization of downloaded SVG."""
    if not isinstance(svg, str):
        raise ValueError("pass decoded UTF-8 SVG")
    if re.search(r"<!\s*(DOCTYPE|ENTITY)|<\?\s*(?!xml\s)|data:", svg, re.I):
        raise ValueError("DTD, entity, PI or data uri forbidden")
    root = ET.fromstring(svg)
    if root.tag != "{"+NS+"}svg":
        raise ValueError("expected SVG root")
    ids, links, count, paths = set(), set(), 0, 0
    for el in root.iter():
        count += 1
        if not isinstance(el.tag, str) or not el.tag.startswith("{"+NS+"}"):
            raise ValueError("foreign namespace forbidden")
        name = el.tag.split("}", 1)[-1]
        if name not in TAGS:
            raise ValueError(f"not an allowed pure-vector element: {name}")
        paths += name == "path"
        for key, val in el.attrib.items():
            local = key.split("}", 1)[-1].lower()
            if local.startswith("on") or local in {"style", "src", "base"}:
                raise ValueError("script/URL-bearing attrs forbidden")
            if local == "id":
                ident = _id(val)
                if ident in ids:
                    raise ValueError(f"duplicate id: {ident}")
                ids.add(ident)
            if local == "href":
                if not val.startswith("#") or not ID.fullmatch(val[1:]):
                    raise ValueError("external href forbidden")
                links.add(val[1:])
            matches = set(REF.findall(val))
            links.update(matches)
            if re.search(r"url\s*\(", REF.sub("", val), re.I):
                raise ValueError("external URL forbidden")
    if not links <= ids:
        raise ValueError("dangling local SVG references: "+", ".join(sorted(links-ids)))
    return {"elements": count, "paths": paths, "local_refs": len(links), "raster_embeds": 0}
