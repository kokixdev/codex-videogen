import json
path = r'C:\Users\myoun\.gemini\antigravity\brain\95fb0521-5d09-43f4-976a-3907db059ace\.system_generated\logs\transcript.jsonl'
with open(path, 'r', encoding='utf-8') as f:
    lines = [json.loads(line) for line in f]

for item in lines[9750:9832]:
    tc = item.get('tool_calls')
    if tc:
        for call in tc:
            name = call.get('name')
            args = call.get('args', {})
            summary = args.get('toolSummary') or str(args.get('CommandLine', ''))[:60] or str(args.get('Path', ''))[:60]
            print(f"{item.get('step_index')} {name}: {summary}")
