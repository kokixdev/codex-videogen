"""Transcribe a video locally and burn in a selectable caption style."""

import argparse
import importlib.util
import os
from pathlib import Path
import shutil
import subprocess
import tempfile


STYLES = Path(__file__).resolve().parent / "styles"


def transcribe(source, model_name, language):
    import numpy as np
    from faster_whisper import WhisperModel

    pcm = subprocess.check_output([
        "ffmpeg", "-v", "error", "-i", str(source), "-map", "0:a:0",
        "-ac", "1", "-ar", "16000", "-f", "f32le", "-",
    ])
    model = WhisperModel(model_name, device="cpu", compute_type="int8")
    segments, _ = model.transcribe(
        np.frombuffer(pcm, dtype=np.float32),
        language=language,
        word_timestamps=True,
        beam_size=5,
    )
    return [
        {"word": word.word, "start": word.start, "end": word.end}
        for segment in segments for word in segment.words or []
    ]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--style", default="marker-highlight", choices=sorted(
        file.parent.name for file in STYLES.glob("*/style.py")
    ))
    parser.add_argument("--model", default="small")
    parser.add_argument("--language", default=None, help="Whisper language code, such as en")
    parser.add_argument("--font", type=Path, default=Path(os.environ.get("WINDIR", "C:/Windows")) / "Fonts/ariblk.ttf")
    parser.add_argument("--caption-y", type=int, default=1460, help="Baseline region on the style's 1920px canvas")
    args = parser.parse_args()

    source = args.source.resolve()
    output = args.output.resolve()
    if not source.is_file() or not args.font.is_file() or not shutil.which("ffmpeg"):
        parser.error("Provide an existing source and font, and install FFmpeg with libass.")
    if output.suffix.lower() != ".mp4" or output.exists():
        parser.error("Choose a new .mp4 output path.")
    if not 100 <= args.caption_y <= 1820:
        parser.error("--caption-y must be between 100 and 1820.")

    spec = importlib.util.spec_from_file_location("caption_style", STYLES / args.style / "style.py")
    style = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(style)
    words = transcribe(source, args.model, args.language)
    if not words:
        parser.exit(1, "Whisper did not detect speech.\n")

    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="subtitles-", dir=output.parent) as directory:
        temp = Path(directory)
        (temp / "captions.ass").write_text(
            style.build_ass(words, args.font, args.caption_y), encoding="utf-8",
        )
        fonts = temp / "fonts"
        fonts.mkdir()
        shutil.copyfile(args.font, fonts / args.font.name)
        subprocess.run([
            "ffmpeg", "-hide_banner", "-nostats", "-v", "error", "-i", str(source),
            "-vf", "ass=captions.ass:fontsdir=fonts", "-map", "0:v:0", "-map", "0:a:0",
            "-c:v", "libx264", "-preset", "fast", "-crf", "17", "-pix_fmt", "yuv420p",
            "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "captioned.mp4",
        ], cwd=temp, check=True)
        (temp / "captioned.mp4").rename(output)
    print(output)


if __name__ == "__main__":
    main()
