# Voice and audio defaults

## ElevenLabs default voice

- Voice name from the user's selection: **River — Relaxed, Neutral, Informative**.
- Voice ID supplied by the user: `SAz9YHcvj6GT2YYXdXww`.
- Use the connected ElevenLabs Creative Studio `creative_generate_speech` tool for the narration. The user supplied the ID directly, so use that exact ID; do not substitute a similarly named library voice. If the user asks for another voice, call `creative_list_voices` and select from the returned results.
- Default delivery: relaxed, neutral, informative, conversational, and clearly paced. Avoid exaggerated announcer emphasis. Use a single narration take by default; make alternatives only when requested.
- Use ElevenLabs' standard multilingual voice model unless the script needs a model-specific capability or the user names a model. Use inline delivery tags only when they improve the line and are supported by the selected model.

## Timing and integration

- Use the final approved script as the source of truth for both voiceover and on-screen captions. Keep punctuation natural for speech.
- Align captions and graphic reveals to word/phrase timing where available; otherwise listen/check the rendered audio and adjust beats by frame.
- Keep narration, music, and effects on separate stems. Normalize or mix only as needed to keep the voice clear.
- Save the resulting audio into the episode's `audio/` directory and copy the render-ready file into the project's Remotion public assets. Keep the script and timing metadata beside the audio.
- Creative Studio media generations can cost credits and their URLs may be temporary. Estimate long or multi-generation jobs first, avoid duplicate retries, and ensure the audio is saved as a durable project asset before starting the Remotion render.
