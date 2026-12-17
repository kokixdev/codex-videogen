"""Face scan overlay. Pass landmark coordinates in the output frame's pixels."""
import math


def draw_scan(draw, size, landmarks, time, start=.23, travel=1.27, hold=.38):
    """Draw onto a Pillow RGB image using ImageDraw.Draw(image, 'RGBA')."""
    width, height = size
    age = time - start
    if not 0 < age < travel + hold:
        return
    fraction = min(1, age / travel)
    ease = fraction * fraction * (3 - 2 * fraction)
    y = round(height * (.23 + .52 * ease))
    scale = width / 1080
    life = min(1, max(0, (travel + hold - age) / hold), age / .15)
    line_alpha = life * max(0, 1 - max(0, age - travel + .10) / .24)
    if line_alpha > 0:
        left, right = round(width * .10), round(width * .90)
        for offset in range(-round(15 * scale), round(15 * scale) + 1):
            opacity = round(58 * line_alpha * math.exp(-abs(offset) / max(1, 4 * scale)))
            draw.line((left, y + offset, right, y + offset), fill=(109, 174, 255, opacity))
        draw.line((left, y, right, y), fill=(181, 220, 255, round(219 * line_alpha)),
                  width=max(1, round(3 * scale)))
    for index, (x, h) in enumerate(landmarks):
        if h >= y or not (0 <= x < width and 0 <= h < height):
            continue
        shown = min(1, (y - h) / max(1, 38 * scale))
        a = round((210 + 35 * math.sin(index * 2.1 + time * 4) ** 2) * life * shown)
        radius = (2.7 + .25 * (index % 4)) * scale
        halo = radius * 2
        draw.ellipse((x - halo, h - halo, x + halo, h + halo), fill=(100, 181, 255, a // 4))
        draw.ellipse((x - radius, h - radius, x + radius, h + radius), fill=(219, 241, 255, a))

