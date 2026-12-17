import { writeFileSync } from "node:fs";
import { plan } from "./timeline.mjs";

// Original synthesized test tones, not dialogue or source soundtrack.
export function writeDemoWav(path, spec = plan) {
  const rate = 48000, channels = 2;
  const count = spec.frameCount * rate / spec.fps;
  const wav = Buffer.alloc(44 + count * channels * 2);
  wav.write("RIFF", 0);
  wav.writeUInt32LE(wav.length - 8, 4);
  wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(channels, 22);
  wav.writeUInt32LE(rate, 24);
  wav.writeUInt32LE(rate * channels * 2, 28);
  wav.writeUInt16LE(channels * 2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(wav.length - 44, 40);

  const tau = 2 * Math.PI;
  const tones = { heel: [113, 22, 0.17], plant: [82, 29, 0.20], switch: [575, 12, 0.14] };
  for (let i = 0; i < count; i++) {
    const t = i / rate;
    const swell = Math.min(1, i / 7200, (count - 1 - i) / 9600);
    let contact = 0;
    for (const cue of spec.cues) {
      const age = t - cue.frame / spec.fps;
      if (age < 0 || age > 0.45 || !tones[cue.id]) continue;
      const [frequency, decay, level] = tones[cue.id];
      contact += level * Math.min(1, age * 700) * Math.exp(-age * decay) * Math.sin(tau * frequency * age);
    }
    const pad = 0.066 * Math.sin(tau * 131 * t) + 0.035 * Math.sin(tau * 196.5 * t);
    const chime = 0.012 * Math.sin(tau * (392 + 2 * Math.sin(tau * 0.12 * t)) * t);
    const l = (pad + chime * 0.68 + contact) * swell;
    const r = (pad * 0.95 + chime + contact * 0.88) * swell;
    wav.writeInt16LE(Math.round(l * 32767), 44 + i * 4);
    wav.writeInt16LE(Math.round(r * 32767), 46 + i * 4);
  }
  writeFileSync(path, wav);
}
