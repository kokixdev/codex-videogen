from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw

DIR = Path(__file__).resolve().parent / 'public' / 'mascots'
WIDTH, HEIGHT = 700, 1040
BAR_Y = 201
HAND_SPAN = 208

def register(name, left, right, bar_y):
    rgba = np.asarray(Image.open(DIR / (name + '.png')).convert('RGBA'), dtype=np.float32) / 255
    height, width = rgba.shape[:2]
    left, right, bar_y = left * width / 260, right * width / 260, bar_y * height / 398
    scale = HAND_SPAN / (right - left)
    y = np.arange(height)[:, None]
    gray = (rgba[:, :, 2] - rgba[:, :, 0] < .12) & (rgba[:, :, 2] - rgba[:, :, 1] < .09)
    rgba[(abs(y - bar_y) < height * 10 / 398) & gray, 3] = 0
    rgba[:, :, :3] *= rgba[:, :, 3:4]
    dx = WIDTH / 2 - scale * (left + right) / 2
    dy = BAR_Y - scale * bar_y
    result = cv2.warpAffine(rgba, np.float32([[scale, 0, dx], [0, scale, dy]]), (WIDTH, HEIGHT))
    alpha = result[:, :, 3:4]
    result[:, :, :3] /= np.maximum(alpha, 1e-4)
    return Image.fromarray((np.clip(result, 0, 1) * 255).astype(np.uint8))

bar = Image.new('RGBA', (WIDTH, HEIGHT))
draw = ImageDraw.Draw(bar)
for dy, color in enumerate(('#152038','#374864','#7386a0','#c4d4e1','#818da2','#47566d','#2a3851','#15213b','#0d162b','#0c1529')):
    draw.line((34, BAR_Y-4+dy, WIDTH-34, BAR_Y-4+dy), fill=color, width=1)
for x in (29, WIDTH-39):
    draw.rounded_rectangle((x, BAR_Y-9, x+12, BAR_Y+9), radius=3, fill='#4c6181')
bar.save(DIR / 'rig-bar.png')
for name, number, anchors in [('hang','00',(79,181,9)), ('pullTop','24',(67,191,57))]:
    figure = register(name, *anchors)
    if number == '24':
        figure.save(DIR / 'rig-drop.png')
    Image.alpha_composite(bar, figure).save(DIR / f'rig-{number}.png')
