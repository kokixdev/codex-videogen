# MuscleMaxx Forearm Finisher

The Remotion entry point is `remotion/src/musclemaxx-forearm-four.tsx`. From the project root:

```powershell
Set-Location remotion
$env:Path = (Resolve-Path '../tools/node').Path + ';' + $env:Path
$assets = (Resolve-Path '../apps/musclemaxx/projects/forearm-four/assets').Path
.\node_modules\.bin\remotion.cmd studio src/musclemaxx-forearm-four.tsx --public-dir="$assets"
```

The narration and story beats are in `production/scenes.json`. Run `production/make_audio.py` with the Kokoro environment, then run `production/align.py` with the local Faster Whisper model to time the graphics against the narration. `production/prepare_reference_art.py` builds transparent cutouts and intermediate exercise frames from the ImageGen sources. Run it with the local rea-video Python, which includes OpenCV.

The editable layers include the shirt comparison, forearm callouts, checklist, equipment and exercise cards, workout plan, and comment CTA.

The ElevenLabs version is registered as `MuscleMaxxForearmFourCharlie`. Its source take is `production/charlie-narration.mp3`. Run `production/align_charlie.py` to retime the graphics and remix the score after replacing the take.
