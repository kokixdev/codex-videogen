import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const projectDir = path.resolve(scriptDir, '..');
const envText = fs.readFileSync(path.join(projectDir, '.env.local'), 'utf8');
const apiKey = envText.match(/^ELEVENLABS_API_KEY=(.*)$/m)?.[1]?.trim();
if (!apiKey) throw new Error('ELEVENLABS_API_KEY is missing from the local env file.');

const args = process.argv.slice(2);
if (args[0] !== '--generate') {
  console.log('Usage: node scripts/generate-elevenlabs-narration.mjs --generate [voice-id]');
  process.exit(0);
}

const configuredVoiceId = envText.match(/^ELEVENLABS_VOICE_ID=(.*)$/m)?.[1]?.trim();
const configuredVoiceName = envText.match(/^ELEVENLABS_VOICE_NAME=(.*)$/m)?.[1]?.trim();
const voiceId = args[1] || configuredVoiceId || 'pNInz6obpgDQGcFmaJgB';
const voiceName = args[1] ? 'Custom voice' : configuredVoiceName || (configuredVoiceId ? 'Configured voice' : 'Adam');
const modelId = 'eleven_flash_v2_5';
const targetDuration = 160.233375;
const timingPath = path.join(projectDir, 'src', 'post3Timing.json');
const timing = JSON.parse(fs.readFileSync(timingPath, 'utf8'));
const lines = timing.lines;
const offsets = [];
let text = '';
for (const [index, line] of lines.entries()) {
  offsets.push(text.length);
  text += (index === 0 ? '' : ' ') + line.text;
}
const requestOffsetCorrection = lines.map((_, index) => index === 0 ? 0 : 1);
for (let i = 0; i < offsets.length; i++) offsets[i] += requestOffsetCorrection[i];

const response = await fetch('https://api.elevenlabs.io/v1/text-to-speech/' + voiceId + '/with-timestamps?output_format=mp3_44100_128', {
  method: 'POST',
  headers: {'xi-api-key': apiKey, 'content-type': 'application/json'},
  body: JSON.stringify({
    text,
    model_id: modelId,
    voice_settings: {
      stability: 0.48,
      similarity_boost: 0.78,
      style: 0.22,
      use_speaker_boost: true,
    },
  }),
});
const result = await response.json();
if (!response.ok) {
  const details = JSON.stringify(result.detail || result);
  throw new Error('ElevenLabs speech generation failed (' + response.status + '): ' + details);
}

const alignment = result.alignment;
if (!alignment || alignment.characters.join('') !== text) {
  throw new Error('ElevenLabs returned an alignment that does not exactly match the source script; timing was not changed.');
}

const workDir = path.join(projectDir, 'work');
fs.mkdirSync(workDir, {recursive: true});
const sourceMp3 = path.join(workDir, 'post3-elevenlabs-source.mp3');
fs.writeFileSync(sourceMp3, Buffer.from(result.audio_base64, 'base64'));

const run = (exe, argv) => {
  const proc = spawnSync(exe, argv, {encoding: 'utf8', windowsHide: true});
  if (proc.error) throw proc.error;
  if (proc.status !== 0) throw new Error(exe + ' failed: ' + (proc.stderr || proc.stdout || 'unknown error'));
  return (proc.stdout || '').trim();
};
const sourceDuration = Number(run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', sourceMp3]));
const tempo = sourceDuration / targetDuration;
if (!Number.isFinite(tempo) || tempo < 0.5 || tempo > 2) {
  throw new Error('The generated narration duration is too far from the established video runtime for a clean speed adjustment.');
}

const outputWav = path.join(projectDir, 'public', 'post3-recreation', 'narration-elevenlabs.wav');
fs.mkdirSync(path.dirname(outputWav), {recursive: true});
run('ffmpeg', [
  '-hide_banner', '-loglevel', 'error', '-y', '-i', sourceMp3,
  '-af', 'atempo=' + tempo.toFixed(8) + ',apad=pad_dur=1,atrim=0:' + targetDuration.toFixed(6) + ',asetpts=PTS-STARTPTS',
  '-ar', '44100', '-ac', '1', '-c:a', 'pcm_s16le', outputWav,
]);

const starts = alignment.character_start_times_seconds;
const ends = alignment.character_end_times_seconds;
const newLines = lines.map((line, lineIndex) => {
  const startOffset = offsets[lineIndex];
  const words = [...line.text.matchAll(/\S+/g)].map((match) => {
    const wordStartIndex = startOffset + match.index;
    const wordEndIndex = wordStartIndex + match[0].length - 1;
    let start = Infinity;
    let end = 0;
    for (let i = wordStartIndex; i <= wordEndIndex; i++) {
      start = Math.min(start, starts[i]);
      end = Math.max(end, ends[i]);
    }
    return {w: match[0], s: start / tempo, e: end / tempo};
  });
  return {
    i: line.i,
    text: line.text,
    start: words[0].s,
    end: words[words.length - 1].e,
    words,
  };
});

const backupPath = path.join(workDir, 'post3Timing-kokoro-backup.json');
if (!fs.existsSync(backupPath)) fs.copyFileSync(timingPath, backupPath);
const newTiming = {
  voice_end: targetDuration,
  engine: 'elevenlabs-eleven_flash_v2_5',
  voice_id: voiceId,
  lines: newLines,
};
fs.writeFileSync(timingPath, JSON.stringify(newTiming, null, 2) + '\n');

const metadata = {
  model: modelId,
  voice: voiceName,
  voice_id: voiceId,
  text_characters: text.length,
  estimated_flash_api_credits: Math.ceil(text.length * 0.5),
  source_audio_seconds: Number(sourceDuration.toFixed(3)),
  final_audio_seconds: Number(targetDuration.toFixed(3)),
  tempo_adjustment: Number(tempo.toFixed(4)),
  output_audio: outputWav,
};
fs.writeFileSync(path.join(workDir, 'post3-elevenlabs-generation.json'), JSON.stringify(metadata, null, 2) + '\n');
console.log(JSON.stringify(metadata, null, 2));

