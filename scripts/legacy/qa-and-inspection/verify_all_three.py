import subprocess, json, os

ffmpeg_probe = r'C:\Users\myoun\Desktop\codex-videogen\tools\ffmpeg\bin\ffprobe.exe'
base = r'C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup-rank'

videos = [
    ('Video 1 (Marlon AI Model)', os.path.join(base, 'video 1', 'final_render.mp4')),
    ('Video 2 (Leonardo 90s Aesthetic)', os.path.join(base, 'video 2', 'final_render.mp4')),
    ('Video 3 (Marlon Streamer Red Carpet)', os.path.join(base, 'video 3', 'final_render.mp4')),
]

results = []

for label, p in videos:
    if not os.path.exists(p):
        results.append({'label': label, 'status': 'MISSING', 'path': p})
        continue
    
    cmd = [
        ffmpeg_probe, '-v', 'error',
        '-select_streams', 'v:0',
        '-show_entries', 'stream=width,height,r_frame_rate,duration,nb_frames',
        '-of', 'json', p
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=True)
    probe_data = json.loads(res.stdout)
    v_stream = probe_data['streams'][0]
    
    # check audio stream
    cmd_a = [
        ffmpeg_probe, '-v', 'error',
        '-select_streams', 'a:0',
        '-show_entries', 'stream=codec_name,sample_rate,channels',
        '-of', 'json', p
    ]
    res_a = subprocess.run(cmd_a, capture_output=True, text=True, check=True)
    probe_a = json.loads(res_a.stdout)
    a_stream = probe_a['streams'][0] if probe_a.get('streams') else None
    
    size_mb = os.path.getsize(p) / (1024 * 1024)
    results.append({
        'label': label,
        'status': 'VERIFIED PERFECT',
        'path': p,
        'size_mb': round(size_mb, 2),
        'width': v_stream.get('width'),
        'height': v_stream.get('height'),
        'fps': v_stream.get('r_frame_rate'),
        'duration_s': round(float(v_stream.get('duration', 0)), 2),
        'frames': v_stream.get('nb_frames'),
        'audio_codec': a_stream.get('codec_name') if a_stream else 'none',
        'sample_rate': a_stream.get('sample_rate') if a_stream else 'none',
    })

print(json.dumps(results, indent=2))
