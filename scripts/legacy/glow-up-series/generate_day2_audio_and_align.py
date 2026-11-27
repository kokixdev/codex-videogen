import os
import json
import subprocess
import soundfile as sf
import numpy as np
from kokoro_onnx import Kokoro
from faster_whisper import WhisperModel

onnx_path = r'C:\Users\myoun\Desktop\codex-videogen\remotion\work\kokoro-model\kokoro-v1.0.onnx'
voices_path = r'C:\Users\myoun\Desktop\codex-videogen\remotion\work\kokoro-model\voices-v1.0.bin'
ffmpeg_exe = r'C:\Users\myoun\Desktop\codex-videogen\tools\ffmpeg\bin\ffmpeg.exe'
whisper_model_path = r'C:\Users\myoun\Desktop\codex-videogen\engine\models\whisper-base.en'

out_dir = r'C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup 30 days\Day 2 - Episode 02 (Story Day 29 - The Shower)\audio'
os.makedirs(out_dir, exist_ok=True)
remotion_public_dir = r'C:\Users\myoun\Desktop\codex-videogen\remotion\public\glowupDay29'
os.makedirs(remotion_public_dir, exist_ok=True)

kokoro = Kokoro(onnx_path, voices_path)
voice = 'am_adam'
speed = 1.14
sample_rate = 24000
pause = np.zeros(int(sample_rate * 0.32), dtype=np.float32)

paragraphs = [
    "Ninety-four percent of you voted for the shower. In Day 1 you chose Marlon to shower, and clearly, you could smell him through your phone screen.",
    "So here we are. Day 29. Twenty-nine days to the wedding. Marlon stands in front of the tub like it's a crime scene. He hasn't seen warm running water since Gangnam Style was trending.",
    "Time to peel off the t-shirt. It doesn't fold; it literally crunches. That shirt has been fused to his torso for so long it qualifies for squatter's rights. He peels off the tube socks. The bathroom floorboards sigh in relief. The three flies around him hold a moment of silence... their natural ecosystem is under threat.",
    "He inspects the shower ledge. The soap? A fossilized bar of eighteen-in-one shampoo-bodywash-motor-oil from 2017. It has hair stuck to it that doesn't even belong to him. The loofah has evolved its own government and municipal tax code. He twists the faucet. The pipes literally scream in agony.",
    "He steps under the stream. The hot water hits him like holy water on a demon. Marlon gasps like a Victorian child tasting Mountain Dew for the first time. A dark spiral of mystery sediment washes down the drain: four years of festival dust, gaming chair sweat, and unfulfilled dreams. The exhaust fan wheezes twice, gives up, and dies.",
    "He steps out. The towel is so stiff it could double as bulletproof armor. He wipes the steam off the mirror. The mirror doesn't crack this time—it's just pleasantly surprised. His skin is red and raw, but for the first time in recorded history, the stink cloud is officially down forty percent. He still looks like a thumb, but at least he's an aerodynamic, clean thumb. Glow-up score ticks up: three percent.",
    "Then his phone dings. It's Maya. 'The tailor called... he had to order industrial ratchet straps for your pants.' Marlon reads it standing in his damp hotel towel. He may smell like bargain-bin citrus now, but water doesn't fix a unibrow that could bridge two continents.",
    "So here's where YOU come in. Marlon survived the water, but Day 28 is approaching fast. Do we PLUCK the unibrow, or finally spray DEODORANT? Comment ONE WORD below: PLUCK or DEODORANT. Top voted word decides tomorrow's episode."
]

print("Synthesizing narration with Kokoro voice 'am_adam'...")
audio_pieces = []
for i, p in enumerate(paragraphs):
    print(f"Generating paragraph {i+1}/{len(paragraphs)}...")
    samples, sr = kokoro.create(p, voice=voice, speed=speed, lang='en-us')
    audio_pieces.append(samples)
    if i < len(paragraphs) - 1:
        audio_pieces.append(pause)

full_audio = np.concatenate(audio_pieces)
raw_wav = os.path.join(out_dir, 'raw_narration.wav')
sf.write(raw_wav, full_audio, sample_rate)
duration = len(full_audio) / sample_rate
print(f"Synthesized full narration: {duration:.2f}s ({len(full_audio)} samples)")

# Resample to 16kHz mono for Whisper alignment and standard playback
wav_16k = os.path.join(out_dir, 'audio_16k.wav')
master_wav = os.path.join(out_dir, 'audio.wav')
remotion_wav = os.path.join(remotion_public_dir, 'audio.wav')

subprocess.run([ffmpeg_exe, '-y', '-i', raw_wav, '-ar', '16000', '-ac', '1', wav_16k], check=True, capture_output=True)
subprocess.run([ffmpeg_exe, '-y', '-i', raw_wav, '-ar', '44100', '-ac', '2', master_wav], check=True, capture_output=True)
subprocess.run([ffmpeg_exe, '-y', '-i', raw_wav, '-ar', '44100', '-ac', '2', remotion_wav], check=True, capture_output=True)

print("Loading Whisper model for word timestamp alignment...")
whisper_model = WhisperModel(whisper_model_path, device='cpu', compute_type='int8')
audio_16k_data, _ = sf.read(wav_16k, dtype='float32')
segments, info = whisper_model.transcribe(audio_16k_data, word_timestamps=True, language='en')

results = {
    "duration": round(info.duration, 4),
    "fps": 30,
    "segments": []
}

seg_idx = 1
for seg in segments:
    words_data = []
    if seg.words:
        for w in seg.words:
            words_data.append({
                "word": w.word.strip(),
                "start": round(w.start, 3),
                "end": round(w.end, 3),
                "startFrame": int(round(w.start * 30)),
                "endFrame": int(round(w.end * 30))
            })
    results["segments"].append({
        "id": seg_idx,
        "start": round(seg.start, 3),
        "end": round(seg.end, 3),
        "startFrame": int(round(seg.start * 30)),
        "endFrame": int(round(seg.end * 30)),
        "text": seg.text.strip(),
        "words": words_data
    })
    seg_idx += 1

# Save timing json in Day 2 folder and in remotion/src/glowup30days
timing_day2 = os.path.join(r'C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup 30 days\Day 2 - Episode 02 (Story Day 29 - The Shower)', 'glowupDay29Timing.json')
timing_remotion = r'C:\Users\myoun\Desktop\codex-videogen\remotion\src\glowup30days\glowupDay29Timing.json'

with open(timing_day2, 'w', encoding='utf-8') as f:
    json.dump(results, f, indent=2)
with open(timing_remotion, 'w', encoding='utf-8') as f:
    json.dump(results, f, indent=2)

print(f"ALIGNMENT COMPLETE! {len(results['segments'])} segments mapped.")
print(f"Total duration: {results['duration']}s ({int(results['duration']*30)} frames)")
