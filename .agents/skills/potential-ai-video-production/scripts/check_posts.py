"""Verify numbered Potential AI post folders and print byte sizes for Drive QA."""
import argparse
import json
from pathlib import Path
import subprocess
import sys


def inspect(path, number):
    folder = path / f"Post {number}"
    videos = list(folder.glob("*.mp4"))
    captions = folder / "caption.txt"
    if len(videos) != 1:
        raise ValueError(f"expected one MP4, found {len(videos)}")
    if not captions.read_text(encoding="utf-8-sig").strip():
        raise ValueError("caption.txt is empty")
    video = videos[0]
    result = subprocess.run(
        ["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(video)],
        check=True, capture_output=True, text=True,
    )
    info = json.loads(result.stdout)
    streams = info["streams"]
    v = next((s for s in streams if s["codec_type"] == "video"), {})
    a = next((s for s in streams if s["codec_type"] == "audio"), {})
    if (v.get("width"), v.get("height"), v.get("codec_name")) != (1080, 1920, "h264"):
        raise ValueError("expected 1080 × 1920 H.264")
    if a.get("codec_name") != "aac":
        raise ValueError("expected AAC audio")
    subprocess.run(
        ["ffmpeg", "-v", "error", "-xerror", "-i", str(video), "-f", "null", "-"],
        check=True,
    )
    return {"post": number, "file": video.name, "video_bytes": video.stat().st_size,
            "caption_bytes": captions.stat().st_size, "seconds": float(info["format"]["duration"])}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("parent", type=Path)
    parser.add_argument("first", type=int)
    parser.add_argument("last", type=int)
    args = parser.parse_args()
    if args.first > args.last:
        parser.error("first post must be at or below last post")
    failed = False
    for number in range(args.first, args.last + 1):
        try:
            print(json.dumps(inspect(args.parent, number)))
        except (OSError, ValueError, KeyError, subprocess.CalledProcessError) as exc:
            print(f"Post {number}: {exc}", file=sys.stderr)
            failed = True
    return int(failed)


if __name__ == "__main__":
    sys.exit(main())

