import json

data = json.load(open(r"C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\potential ai story\words_60s.json", encoding="utf-8"))
words = data["words"]

current_sentence = []
sentence_start = 0.0

for i, w in enumerate(words):
    if not current_sentence:
        sentence_start = w["start"]
    current_sentence.append(w["word"])
    if w["word"].endswith((".", "?", "!")) or i == len(words) - 1:
        text = " ".join(current_sentence)
        print(f"[{sentence_start:5.2f}s -> {w['end']:5.2f}s] {text}")
        current_sentence = []
