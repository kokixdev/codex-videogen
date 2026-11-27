# Subtitle styles

Run from the video project root. Install FFmpeg with libass and make sure it is on PATH. Install the Python dependencies with `python -m pip install -U faster-whisper av Pillow`. Whisper runs locally on the CPU. The first run may download model weights.

```powershell
python engine/subtitles/caption.py "input.mp4" "output.mp4" --style marker-highlight --language en
```

Omit `--language` to let Whisper detect it. Use `--caption-y` to move captions up or down, or `--font` to provide a different TrueType font. Pick a fresh output filename for each render.

## Add another style

Create `styles/<style-name>/style.py` with a `build_ass(words, font_path, caption_y)` function that returns an ASS subtitle script. Each word has `word`, `start` and `end` fields, with times in seconds. Add a README in the style folder to document placement and design. The CLI discovers style folders automatically and lists them in `--help`.
