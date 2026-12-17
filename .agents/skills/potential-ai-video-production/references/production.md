# Production and delivery

## Runtime and files

Resolve assets relative to this skill folder. Use the bundled Montserrat variable font, official Potential AI logo, branded rating card, and soft sweep in `assets/`. The bundled sweep includes a short lead-in before the audible swish. The skill does not need earlier chats, the old video work folders, reference-post MP4s, or project-specific absolute paths. Python 3, Pillow, FFmpeg, and FFprobe are needed for the optional helpers. Use the available image-generation and audio tools when producing new media. If a preferred tool is unavailable, preserve work that can be completed and disclose any provider or voice substitution.

Use a task scratch folder for prompts, frames, audio and variants. Deliver posts as MP4 and `caption.txt`. Continue numbering only when the intended series or destination is clear. Use numbered per-post folders and keep other formats out of the handoff unless requested. Keep the local original and replacement separate until verification.

## Visual assets and shot setup

1. For adaptations, inspect the actual reference video and notes or transcript when supplied. Carry forward the creative idea and useful visual timing while creating fresh Potential AI writing and imagery.
2. Generate one distinct fictional adult per post. Use premium, natural American editorial portrait styling, approximately eye-level, neutral soft light, charcoal or dark shirt, clean skin detail, and real transparent alpha without a white backdrop or cast shadow. Include the full hair, relevant landmark, and enough shoulders for framing. Include visual variety across the batch.
3. Generate one master portrait first. Use it for each individual edit and request that only the variable under discussion change. Inspect each variant before committing to it. Angle comparisons require true front, true profile, or three-quarter poses as narrated. Use the same source image for a mirror or a rigid angle demo where it gives tighter control. Check transparent PNG edges on black.
4. Register the eyes or another intentionally stable landmark before crossfading variants. Aim for roughly 0.25–0.40 seconds for simple changes, adjusted to speech. Align guides to each shot, including during motion. A scan line sweeps from above the face down past the chin while visible dots appear progressively behind it, tracking the brow, eyes, cheek, nose, lips, and jaw. Apply the scan only where it serves the brief. Do not add corner brackets or cover the face in a dense dot grid.
5. Use concise Montserrat labels, thin guides and short underlines. Keep the header and captions comfortably inside the vertical safe area. Let calculations occupy stable space with a clear reveal. Leave physical space between the end-card heading and rating card. Use the official logo above the CTA and avoid branding that belongs to the inspiration account.

For a reusable opening scan, import `draw_scan` from `scripts/scan.py`. Pass measured portrait landmarks already transformed into video pixels. This helper renders graphics only. Place `assets/soft-air-sweep.wav` on the audio timeline at the opening, accounting for its built-in lead-in. Use an airy, light swish under the voice and check it on the actual mix. Favor a softer sound over an electronic scanner cue. If the user explicitly requests exact reference audio, isolate the reference cue and check its timing against the reference; disclose any approximation.

## Narration and export

Use Carter from ElevenLabs for consistent US-English narration when available, voice ID `fIZCvZKbNUrjUjDHiI4U` and V4 where supported. Treat IDs as provider configuration and confirm availability if a call fails. Begin curious and brisk, explain conversationally, and make the CTA warm and natural. Generate clean speech, align the actual words, and use small word-highlight groups so captions are readable and stay synchronized. Write each topic-specific ending before recording. Align changes to the spoken cue, then check the finished audio for clarity, the correct wording, and an audible but quiet swish.

Export 1080 × 1920, 30 fps, H.264 with AAC audio. A clean FFmpeg decode and metadata report are quick delivery checks. Use `python scripts/check_posts.py <post-parent> <first-number> <last-number>` to verify numbered local folders, video/audio streams and captions. Use playback and frame inspection for creative and factual checks; a clean decode cannot verify those.

## Google Drive delivery

When the user asks for Drive, default to the established Potential AI series folder if this is that series. Resolve that folder from the current task, confirmed project settings, or a connected Drive search. Honor a different destination if specified. List the parent before writing and match existing `Post N` folders by name and ID. Keep the MP4 and that post's `caption.txt` together. Update the existing combined `Captions.txt` when it already tracks the same numbered series. Store separate transparent portraits together only when source assets are part of the deliverable. Upload standalone files and folders.

For revisions, normally update each existing Drive MP4 and caption in place so links remain valid. If the user explicitly wants older copies removed and newly uploaded files, verify the new files first and move the confirmed older Drive copies to Trash afterward. Apply equivalent scope checks to authorized local cleanup. After every upload or replacement, list the destination and confirm IDs when relevant and expected byte sizes for the MP4 and caption. Report what was verified and any exceptions.
