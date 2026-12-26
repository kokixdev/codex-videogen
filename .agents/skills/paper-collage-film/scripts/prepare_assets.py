#!/usr/bin/env python3
"""Prepare authorized PNG cutouts and readable typeset paper labels (Pillow)."""
import argparse
from pathlib import Path
import random
from PIL import Image, ImageDraw, ImageFilter, ImageFont

CREAM = (235, 226, 207, 255)

def cutout(source, destination, border=10):
    image = Image.open(source).convert("RGBA")
    alpha = image.getchannel("A")
    if alpha.getextrema()[0] == 255:
        raise ValueError("Cutout requires a transparent PNG; generate or supply an isolated subject.")
    bounds = alpha.getbbox()
    if bounds is None:
        raise ValueError("Source is entirely transparent.")
    image = image.crop(bounds)
    out = Image.new("RGBA", (image.width + 4 * border, image.height + 4 * border))
    out.alpha_composite(image, (2 * border, 2 * border))
    expanded = out.getchannel("A").filter(ImageFilter.MaxFilter(2 * border + 1))
    paper = Image.new("RGBA", out.size, CREAM)
    paper.putalpha(expanded)
    paper.alpha_composite(out)
    paper.save(destination)

def label(text, destination, accent="#211d19", size=110, font=None):
    face = ImageFont.truetype(font or "DejaVuSerif-Bold.ttf", size)
    box = face.getbbox(text)
    pad = max(24, size // 3)
    w, h = box[2] - box[0] + 4 * pad, box[3] - box[1] + 2 * pad
    im = Image.new("RGBA", (w, h))
    draw = ImageDraw.Draw(im)
    rng = random.Random(921)
    top = [(x, rng.randint(1, pad // 4)) for x in range(0, w, max(8, pad // 2))] + [(w-1,3)]
    bottom = [(x, h-rng.randint(1,pad//4)) for x in reversed(range(0,w,max(8,pad//2)))] + [(0,h-4)]
    draw.polygon(top+bottom, fill=CREAM)
    draw.text((2*pad-box[0],pad-box[1]),text,font=face,fill=accent)
    im.save(destination)

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    sub=ap.add_subparsers(dest="action",required=True)
    p=sub.add_parser("cutout");p.add_argument("source");p.add_argument("destination");p.add_argument("--border",type=int,default=10)
    p=sub.add_parser("label");p.add_argument("text");p.add_argument("destination");p.add_argument("--accent",default="#211d19");p.add_argument("--size",type=int,default=110);p.add_argument("--font")
    a=ap.parse_args()
    dest=Path(a.destination);dest.parent.mkdir(parents=True,exist_ok=True)
    if a.action=="cutout":
        if not 1 <= a.border <= 100: ap.error("--border must be 1–100")
        cutout(a.source,dest,a.border)
    else:
        if not a.text.strip() or a.size<8: ap.error("label requires text and valid size")
        label(a.text,dest,a.accent,a.size,a.font)
if __name__=="__main__":main()
