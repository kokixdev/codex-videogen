import json

src_file = r'C:\Users\myoun\Desktop\codex-videogen\remotion\src\doctor_strangeRankingCaptions.json'
with open(src_file, 'r', encoding='utf-8') as f:
    raw = json.load(f)

words_list = raw.get('words', [])

blocks = []
cur_block_words = []
for w in words_list:
    token = w.get('word', w.get('text', ''))
    cur_block_words.append({
        'text': token,
        'startFrame': w['startFrame'],
        'endFrame': w['endFrame'],
        'start': w['start'],
        'end': w['end']
    })
    is_end = token.endswith('.') or token.endswith('?') or token.endswith('!')
    is_comma = len(cur_block_words) >= 5 and (token.endswith(',') or token.endswith(':'))
    is_long = len(cur_block_words) >= 8
    if is_end or is_comma or is_long:
        blocks.append({
            'startFrame': cur_block_words[0]['startFrame'],
            'endFrame': cur_block_words[-1]['endFrame'] + 6,
            'text': ' '.join([item['text'] for item in cur_block_words]),
            'words': cur_block_words
        })
        cur_block_words = []

if cur_block_words:
    blocks.append({
        'startFrame': cur_block_words[0]['startFrame'],
        'endFrame': cur_block_words[-1]['endFrame'] + 6,
        'text': ' '.join([item['text'] for item in cur_block_words]),
        'words': cur_block_words
    })

with open(src_file, 'w', encoding='utf-8') as f:
    json.dump(blocks, f, indent=2)

# Also copy to video 16 folder
archive_file = r'C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup-rank\video 16 - doctor strange\captions.json'
archive_file2 = r'C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup-rank\video 16 - doctor strange\doctor_strangeRankingCaptions.json'
with open(archive_file, 'w', encoding='utf-8') as f:
    json.dump(blocks, f, indent=2)
with open(archive_file2, 'w', encoding='utf-8') as f:
    json.dump(blocks, f, indent=2)

print(f"Successfully converted captions to {len(blocks)} blocks!")
