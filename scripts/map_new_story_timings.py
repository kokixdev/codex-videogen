import json

with open(r"C:\Users\myoun\Desktop\codex-videogen\remotion\src\potentialAIStoryWords.json", encoding="utf-8") as f:
    data = json.load(f)

words = data["words"]
print(f"Total duration: {data['duration']}s, total words: {len(words)}")

# Print every 10th word and important landmark words
landmarks = [
    "jawline", "dropped", "coffee", "disbelief", "rayan", "rejected", 
    "mirror", "mouth", "breather", "definition", "gadgets", "scanned", 
    "potential", "3.4", "8.9", "180", "morning", "submersion", "mewing", 
    "masseter", "vanished", "café", "silent", "counter", "smiled", 
    "walked", "tonight", "cooked", "untapped", "below", "score"
]

for w in words:
    clean = w["word"].lower().strip(".,?!:\"")
    if clean in landmarks:
        print(f"{w['start']:6.2f}s - {w['end']:6.2f}s : {w['word']}")
