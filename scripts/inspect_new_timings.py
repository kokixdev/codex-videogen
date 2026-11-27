import json

data = json.load(open(r"C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\potential ai story\words_v2.json", encoding="utf-8"))
words = data["words"]

keys = [
    "first", "began", "1:14", "shout", "folded", "reflection", "ghost",
    "psychology", "geometry", "background", "desperate", "uploaded", "truth",
    "score:", "potential:", "locked", "eighty", "debloating", "mewing",
    "masseter", "outline", "sharpened", "hollowed", "shifted", "months",
    "crewneck", "silent", "looked", "stopped", "walked", "ceiling", "mirror",
    "cooked", "untapped", "comment"
]

for k in keys:
    for i, w in enumerate(words):
        if k in w["word"].lower():
            start_idx = max(0, i - 1)
            end_idx = min(len(words), i + 6)
            ctx = " ".join([x["word"] for x in words[start_idx:end_idx]])
            print(f"{k:14} | {w['start']:6.2f}s | {ctx}")
            break
