import json

data = json.load(open(r"C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\potential ai story\words_60s.json", encoding="utf-8"))
words = data["words"]
print("Total words:", len(words))
print("Start:", words[0])
print("End:", words[-1])

key_anchors = [
    ("Did you know", ["did", "you", "know"]),
    ("Rayan student", ["happened", "to", "a", "23-year-old"]),
    ("Mirror mouth-breather", ["looked", "in", "the", "mirror"]),
    ("Fake jaw gadgets", ["instead", "of", "buying"]),
    ("Potential AI scan", ["scanned", "his", "face"]),
    ("Diagnosis 3.4 to 8.9", ["current", "facial", "score"]),
    ("Rayan locked in", ["locked", "in", "for", "180"]),
    ("Ice water debloat", ["every", "morning", "ice-water"]),
    ("Hard mewing maxilla", ["hard", "mewing"]),
    ("Masseter tension", ["masseter", "tension"]),
    ("Razor jawline", ["soft", "outline", "vanished"]),
    ("Split comparison", ["sharpened", "into", "a", "razor-sharp"]),
    ("Cafe entrance", ["six", "months", "later"]),
    ("Maya shocked", ["when", "she", "looked", "up"]),
    ("Cafe departure", ["dropped", "her", "cup"]),
    ("Mirror tonight", ["look", "in", "the", "mirror"]),
    ("Outro CTA", ["comment", "potential", "ai"])
]

for label, query in key_anchors:
    found = False
    for i in range(len(words) - len(query) + 1):
        match = True
        for j in range(len(query)):
            if query[j].lower() not in words[i+j]["word"].lower():
                match = False
                break
        if match:
            print(f"{label:22} | {words[i]['start']:5.2f}s | {' '.join([w['word'] for w in words[i:i+6]])}")
            found = True
            break
    if not found:
        # fallback single word
        for i, w in enumerate(words):
            if query[0].lower() in w["word"].lower():
                print(f"{label:22} | {w['start']:5.2f}s | (fallback) {' '.join([x['word'] for x in words[i:i+6]])}")
                break
