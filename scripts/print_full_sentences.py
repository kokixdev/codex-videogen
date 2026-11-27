import json

with open(r"C:\Users\myoun\Desktop\codex-videogen\remotion\src\potentialAIStoryWords.json", encoding="utf-8") as f:
    data = json.load(f)

words = data["words"]
print("Total words:", len(words))

sentence = []
for w in words:
    sentence.append(w["word"])
    if any(p in w["word"] for p in [".", "?", "!"]):
        s_text = " ".join(sentence)
        s_start = [x for x in words if x["word"] == sentence[0]][0]["start"]
        print(f"[{w['start'] - len(sentence)*0.2:.1f}s - {w['end']:.1f}s] {s_text}")
        sentence = []
