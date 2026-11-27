import json
from pathlib import Path

SRC_DIR = Path(r"C:\Users\myoun\Desktop\codex-videogen\remotion\src")
captions_file = SRC_DIR / "johnRankingCaptions.json"
captions = json.load(open(captions_file, encoding="utf-8"))

for cap in captions:
    new_words = []
    skip_next = False
    words = cap.get("words", [])
    i = 0
    while i < len(words):
        w = words[i]
        next_w = words[i+1] if i + 1 < len(words) else None
        
        # Check if next_w starts with '.' or '-' (e.g. '2' + '.0' or 'D' + '-tier')
        if next_w and (next_w["text"].startswith(".") or next_w["text"].startswith("-")):
            merged_text = w["text"] + next_w["text"]
            if merged_text == "A-tier." or merged_text == "A-tier":
                merged_text = merged_text.replace("A-tier", "S-tier")
            merged_word = {
                "text": merged_text,
                "startFrame": w["startFrame"],
                "endFrame": next_w["endFrame"],
                "start": w["start"],
                "end": next_w["end"]
            }
            new_words.append(merged_word)
            i += 2
            continue
            
        # Fix individual words
        if w["text"] == "A-tier." or w["text"] == "A-tier":
            w["text"] = w["text"].replace("A-tier", "S-tier")
        if w["text"].lower() == "candle":
            w["text"] = "canthal"
            
        new_words.append(w)
        i += 1
        
    cap["words"] = new_words
    cap["text"] = " ".join(w["text"] for w in new_words)

with open(captions_file, "w", encoding="utf-8") as f:
    json.dump(captions, f, indent=2)
print("Successfully merged and cleaned all subtitle word tokens!")
