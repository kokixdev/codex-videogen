# BlueMaxx starter fixture

This is original public practice geometry, **not** the user's body or an exercise/anatomy demonstration. There is no voice, music or external asset. The motion is independently evaluated in SVG; the fixture validates a story-plan format, IK contact joint, rail, dial, roller, reveal, detached drops and a smooth physical/camera seam.

From the repository root:
```sh
S=.agents/skills/getfitwithbluemaxx
mkdir -p work/bluemaxx-fixture
python -B "$S/scripts/preview.py" "$S/templates/episode.fixture.json" --frame 45 > work/bluemaxx-fixture/pose.svg
python -B "$S/scripts/preview.py" "$S/templates/episode.fixture.json" --seam
python -B -m unittest discover -s "$S/tests"
python -B "$S/scripts/render_fixture.py" "$S/templates/episode.fixture.json" work/bluemaxx-fixture/demo.mp4 --width 270
python -B "$S/scripts/verify_export.py" work/bluemaxx-fixture/demo.mp4 --width 270 --height 480 --fps 120 --duration 4 --codec h264 --loop
```

Python 3.11+, FFmpeg and FFprobe with libx264, installed Cairo/librsvg/glib/gobject, little-endian RGB24 Cairo (the reference implementation is tested on Linux). No provider or install script. SVG and numerical tests alone work without renderer libs. Use a new output filename or keep the prior valid output; a failed encode may leave a partial file and must not be delivered. The first few narrow captions are resolution-dependent; the demo is not proof of full production quality or user-device playback.

For a new episode, copy the JSON planning example to your ignored work area, select a logical design size, actual verified cadence, exclusive end frame and proper asset manifest, then author a scene adapter for the real storyboard. The fixture renderer will not execute arbitrary input as code and only renders the built-in demo. Use functions in `components.py` and `preview.validate_spec` for new locally authored compositions; set appropriate hardware/format limits after a real render probe. Add the separate private asset pack as described in [the rig guide](../references/character-and-motion.md). You can save a dense source contact burst or editable key poses for local QA; don't publish those or the character itself.

After actual MP4 encode, run the verifier at exact export settings. Use `--audio` for a voiced audio track (also checks decoded true-peak, default ≤−1 dBTP), `--loop` for small post-encode neighboring luma checks, and `--max-mib` for a verified attachment limit. Luma/picture hashes are diagnostic; do not infer smoothness/audience response from them alone. At native size and phone size, inspect motion and contact through the encoded last → first frames, play at least two consecutive cycles with sound, and check the storyboard/action, color, typography, provenance, timing and device experience separately.
