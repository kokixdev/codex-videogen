import subprocess
import os

ffmpeg = r'C:\Users\myoun\Desktop\codex-videogen\tools\ffmpeg\bin\ffmpeg.exe'
base = r'C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup-rank'

configs = [
    {
        'video': os.path.join(base, 'video 1', 'final_render.mp4'),
        'out_dir': os.path.join(base, 'video 1', 'assets', 'stills'),
        'stills': [
            ('01_hook_baseline_callouts.png', '00:00:06'),
            ('02_tier_c_skin_callout.png', '00:00:19'),
            ('03_tier_b_jawline_callouts.png', '00:00:32'),
            ('04_tier_a_hunter_eyes_callouts.png', '00:00:48'),
            ('05_tier_s_peak_model_callouts.png', '00:01:05'),
            ('06_summary_tier_glide.png', '00:01:17'),
            ('07_outro_potential_ai_cta.png', '00:01:20'),
        ]
    },
    {
        'video': os.path.join(base, 'video 2', 'final_render.mp4'),
        'out_dir': os.path.join(base, 'video 2', 'assets', 'stills'),
        'stills': [
            ('01_hook_baseline_callouts.png', '00:00:06'),
            ('02_tier_c_skin_callout.png', '00:00:19'),
            ('03_tier_b_jawline_callouts.png', '00:00:32'),
            ('04_tier_a_hunter_eyes_callouts.png', '00:00:48'),
            ('05_tier_s_peak_model_callouts.png', '00:01:05'),
            ('06_summary_tier_glide.png', '00:01:17'),
            ('07_outro_potential_ai_cta.png', '00:01:21'),
        ]
    },
    {
        'video': os.path.join(base, 'video 3', 'final_render.mp4'),
        'out_dir': os.path.join(base, 'video 3', 'assets', 'stills'),
        'stills': [
            ('01_hook_baseline_callouts.png', '00:00:06'),
            ('02_tier_c_skin_callout.png', '00:00:19'),
            ('03_tier_b_jawline_callouts.png', '00:00:33'),
            ('04_tier_a_hunter_eyes_callouts.png', '00:00:48'),
            ('05_tier_s_peak_model_callouts.png', '00:01:06'),
            ('06_summary_tier_glide.png', '00:01:18'),
            ('07_outro_potential_ai_cta.png', '00:01:22'),
        ]
    }
]

for conf in configs:
    os.makedirs(conf['out_dir'], exist_ok=True)
    for filename, timestamp in conf['stills']:
        out_p = os.path.join(conf['out_dir'], filename)
        cmd = [
            ffmpeg, '-y', '-ss', timestamp, '-i', conf['video'],
            '-frames:v', '1', '-q:v', '2', out_p
        ]
        subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        print(f"Extracted still {filename} at {timestamp}")

print("All verification stills generated successfully!")
