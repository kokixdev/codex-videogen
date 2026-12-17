import fs from 'node:fs';
import path from 'node:path';

const projectDir = 'C:/Users/myoun/Desktop/codex-videogen/apps/musclemaxx/projects/sit-ups-30-days';
const envText = fs.readFileSync('C:/Users/myoun/Desktop/codex-videogen/remotion/.env.local', 'utf8');
const apiKey = envText.match(/^ELEVENLABS_API_KEY=(.*)$/m)?.[1]?.trim();
if (!apiKey) throw new Error('ElevenLabs API key missing.');

const voiceId = 'IKne3meq5aSn9XLyUdCD'; // Charlie
const text = `What if you did 100 sit-ups every day for 30 days? Day one, you crank out reps as fast as you can. Your abs burn, but your neck aches. By day seven, your lower back is stiff and your hip flexors feel like fire. That's your warning. You're not curling your spine—you're just pulling with your hips. So you stop rushing. You glue your lower back to the mat and tuck your chin. Day 14, you curl rib to pelvis with pure core control. No momentum. By day 30, in this example, your core is rock solid and your spine feels great. Quality beats endless reps every time. Want to build your next workout? Try MuscleMaxx.`;

console.log('Requesting Charlie TTS with timestamps from ElevenLabs...');
const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/with-timestamps?output_format=mp3_44100_128`, {
  method: 'POST',
  headers: {
    'xi-api-key': apiKey,
    'content-type': 'application/json',
  },
  body: JSON.stringify({
    text,
    model_id: 'eleven_flash_v2_5',
    voice_settings: {
      stability: 0.50,
      similarity_boost: 0.75,
    },
  }),
});

if (!res.ok) {
  const err = await res.text();
  throw new Error(`ElevenLabs error (${res.status}): ${err}`);
}

const data = await res.json();
const audioBuffer = Buffer.from(data.audio_base64, 'base64');
fs.writeFileSync(path.join(projectDir, 'charlie.mp3'), audioBuffer);
console.log('Saved charlie.mp3 (' + audioBuffer.length + ' bytes)');

// Extract word timestamps from character alignment
const alignment = data.alignment;
const starts = alignment.character_start_times_seconds;
const ends = alignment.character_end_times_seconds;
const words = [];

for (const match of text.matchAll(/\S+/g)) {
  const startIndex = match.index;
  const endIndex = startIndex + match[0].length - 1;
  let wordStart = Infinity;
  let wordEnd = 0;
  for (let i = startIndex; i <= endIndex && i < starts.length; i++) {
    wordStart = Math.min(wordStart, starts[i]);
    wordEnd = Math.max(wordEnd, ends[i]);
  }
  words.push({
    word: match[0],
    start: Number(wordStart.toFixed(3)),
    end: Number(wordEnd.toFixed(3)),
  });
}

fs.writeFileSync(path.join(projectDir, 'words.json'), JSON.stringify(words, null, 2));
console.log(`Saved ${words.length} word timestamps to words.json`);
console.log(`Audio duration: approx ${words[words.length - 1].end.toFixed(1)}s`);
