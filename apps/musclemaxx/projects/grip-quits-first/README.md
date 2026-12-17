# Muscle Man Post Two — Why Your Grip Quits First

A 3:04 portrait reel at 1080 × 1920 and 30 fps. The episode opens on a slipping pull-up grip and uses a second rep for comparison. It then demonstrates a dead hang with optional box support and a farmer's carry with a standing-hold alternative. It closes with a same-angle retest and the Grip or Back question.

The expressive character is based on the existing blue mascot. The public/mascots folder includes the 16 generated cutouts plus pull-up animation poses registered to one fixed bar. The performance uses cutout animation, timed expressions, and an illustrated pose sequence. The pull-up frames can be regenerated with rig_pullup.py and the Python Pillow, NumPy, and OpenCV packages.

The Jack John take was generated in ElevenLabs. jack-john-timed.wav is the paced narration and sound-effects.wav contains the cue-aligned effects. public/mix.wav is the mix used by Remotion. Captions were aligned to the narration and checked against the script.

From the repository's remotion directory:

    npx remotion render src/muscle-man-post-two.tsx MuscleManPostTwo "Post Two.mp4" --public-dir="../apps/musclemaxx/projects/grip-quits-first/public"
