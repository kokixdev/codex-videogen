# Weight audio

The bundled stereo 44.1 kHz PCM assets are in [the template's effects directory](../assets/template/exercises/public/effects/).

- `plate-approach.wav` is the short movement cue for a disc slide, pin withdrawal or weight change edit.
- `plate-contact.wav` is the impact cue for seating the plate, inserting the pin or switching dumbbells at rest.

The two files were extracted from a mixed reference by coherently aligning six repetitions of each cue. Faint backing audio may remain. Each WAV has about 12 ms before the aligned transient. Start the file 529 samples before the action anchor when editing at 44.1 kHz. At 30 fps there are 1,470 audio samples per video frame. The renderer makes each episode's stem from the same cue timeline used by the scene. Cable pin sparks and indicated load changes belong on the contact frame.

Use `npm run render -- bench-press --reference-mix` to use the supplied original soundtrack for that MP4. The bench HTML example plays that soundtrack. The default bench export and other MP4s use the reusable effects-only stem. The curl, stack selector and other derived scenes may use the approach and hit as editorial accents.

To isolate another repeated pair, write a JSON object mapping names such as `plate-approach` and `plate-contact` to onset guesses in seconds. Use five or more repeats of the same sound, close to roughly 20 ms of the actual transients. Then run:

```powershell
ffmpeg -i reference.mp4 -vn -ac 2 -ar 44100 -c:a pcm_s16le reference.wav
python path/to/skill/scripts/isolate_cues.py reference.wav onsets.json extracted
```

The extractor requires NumPy and SciPy. The example [reference onset guesses](../assets/reference-onsets.json) reproduce the timing analysis for the bundled sounds. Audition the clips for remaining music, clipping and cuts. Adjust the cue guesses or replace the sound when the source mix obscures it. The extractor also writes the estimated onset and proposed frame for each take.

