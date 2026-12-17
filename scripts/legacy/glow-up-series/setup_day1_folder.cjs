const fs = require('fs');
const path = require('path');

const baseDir = 'C:/Users/myoun/Desktop/codex-videogen';
const day1Dir = path.join(baseDir, 'day 1');
const day1Src = path.join(day1Dir, 'src');
const day1Audio = path.join(day1Dir, 'audio');
const day1Video = path.join(day1Dir, 'video');

// Create directories
fs.mkdirSync(day1Src, { recursive: true });
fs.mkdirSync(day1Audio, { recursive: true });
fs.mkdirSync(day1Video, { recursive: true });

// 1. Copy all source files from remotion/src/glowup30days
const srcGlowup = path.join(baseDir, 'remotion/src/glowup30days');
const srcFiles = fs.readdirSync(srcGlowup);
for (const file of srcFiles) {
  // We do not copy PotentialAIScanScene since user asked to remove it
  if (file === 'PotentialAIScanScene.tsx') continue;
  const src = path.join(srcGlowup, file);
  const dest = path.join(day1Src, file);
  fs.copyFileSync(src, dest);
  console.log(`Copied src: ${file}`);
}

// 2. Copy audio file
const audioSrc = path.join(baseDir, 'remotion/public/glowup30days/audio.wav');
if (fs.existsSync(audioSrc)) {
  fs.copyFileSync(audioSrc, path.join(day1Audio, 'audio.wav'));
  console.log('Copied audio: audio.wav');
}

// 3. Create a dedicated standalone render script inside day 1
const renderScriptContent = `// Standalone Render Script for Day 1
// Run with: node render.cjs
const path = require('path');
const fs = require('fs');
const { bundle } = require('@remotion/bundler');
const { renderMedia, selectComposition } = require('@remotion/renderer');

async function main() {
  const rootDir = path.resolve(__dirname, '..');
  const entryPoint = path.resolve(rootDir, 'remotion/src/index.ts');
  const outPath = path.resolve(__dirname, 'video/episode_01_day_30_glowup.mp4');

  console.log('Bundling Day 1 composition...');
  const bundleLocation = await bundle({
    entryPoint,
  });

  console.log('Selecting GlowUpDay30Full composition...');
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'GlowUpDay30Full',
  });

  console.log(\`Rendering \${composition.durationInFrames} frames @ \${composition.fps} FPS...\`);
  const startTime = Date.now();

  await renderMedia({
    composition,
    serveUrl: bundleLocation,
    codec: 'h264',
    outputLocation: outPath,
    overwrite: true,
    concurrency: 4,
    onProgress: ({ renderedFrames, progress }) => {
      const pct = Math.floor(progress * 100);
      if (pct % 10 === 0) {
        console.log(\`Progress: \${pct}% (\${renderedFrames}/\${composition.durationInFrames})\`);
      }
    },
  });

  console.log(\`Render complete! Output saved to: \${outPath}\`);
}

main().catch(console.error);
`;

fs.writeFileSync(path.join(day1Dir, 'render.cjs'), renderScriptContent, 'utf-8');
console.log('Created: day 1/render.cjs');

// 4. Create a comprehensive README.md in day 1
const readmeContent = `# Day 1: Dale's 30-Day Glow Up (Episode 01)

This folder contains **everything** needed for Day 1 (Episode 01) of the series, organized cleanly so you can make any future changes, adjust timings, swap characters, or use it as a template for Day 2, Day 3, and beyond.

---

## Folder Structure

\`\`\`
day 1/
├── src/                         # All Remotion TypeScript components & timing data
│   ├── GlowUpDay30FullVideo.tsx # Main composition, scene orchestration & camera controller
│   ├── CharacterDale.tsx        # Fully articulated Dale character rig (expressions, limbs, Crocs, rings)
│   ├── BedroomScene.tsx         # Scene 1 & 11: Dale's bedroom environment
│   ├── PhoneChatScene.tsx       # Scene 2 & 11B: Interactive iMessage chat (typing, backspacing, sending "k")
│   ├── HighSchoolScene.tsx      # Scene 3: High school flashback
│   ├── BathroomScene.tsx        # Scene 6: Bathroom with mirror glass cracking
│   ├── KitchenScene.tsx         # Scene 7: Kitchen breakfast, drinking expired milk
│   ├── StreetScene.tsx          # Scene 8: City street with pigeon on head
│   ├── TuxScene.tsx             # Scene 9: Tuxedo fitting & tailor measuring tape
│   ├── BusScene.tsx             # Scene 10: Bus window reflection, city skyline, roller shade
│   ├── SplitVotingScene.tsx     # Scene 12: Interactive cliffhanger voting dilemma (Choice A vs B)
│   ├── KineticCaptions.tsx      # Word-level animated kinetic captions synchronized to narration
│   ├── GlowUpHUD.tsx            # Top-left HUD banner ("30 DAYS TO THE WEDDING", "DAYS LEFT 30", "GLOW-UP 0%")
│   └── glowupDay30Timing.json   # Whisper-aligned millisecond word-level timing data
├── audio/
│   └── audio.wav                # Full master narration + sound design audio track (81.68s)
├── video/
│   └── episode_01_day_30_glowup.mp4 # Final rendered production video (1080x1920, 30fps)
├── render.cjs                   # 1-click standalone render script (node render.cjs)
└── README.md                    # This documentation file
\`\`\`

---

## Video Specifications
- **Format**: Vertical 9:16 (Shorts / Reels / TikTok)
- **Resolution**: 1080 × 1920
- **Frame Rate**: 30 FPS
- **Total Frames**: 2450 frames
- **Duration**: 81.685 seconds (1 min 21.68s)
- **Audio**: AAC 44.1kHz Stereo, synced to kinetic captions

---

## Scene Timeline Breakdown

| Scene | Frame Range | Duration | Description |
|---|---|---|---|
| **Scene 1: Bedroom Roast** | 0 – 395 | 13.1s | Dale in bedroom, opening wave, narrator roasts earwax, unibrow, Crocs |
| **Scene 2: Maya Texts** | 395 – 530 | 4.5s | Phone pops up: Maya sends *"can't wait to walk down the aisle with you :)"* |
| **Scene 3: High School Flashback**| 530 – 640 | 3.7s | Flashback to high school days |
| **Scene 4: Delusion & Daydream** | 640 – 720 | 2.7s | Dale blushing holding phone with floating hearts |
| **Scene 5: 40% Forehead** | 720 – 770 | 1.7s | Maya's text forehead close-up |
| **Scene 6: Bathroom Mirror** | 770 – 1170 | 13.3s | Dale looks in mirror, mirror glass progressively cracks from sound |
| **Scene 7: Expired Milk** | 1170 – 1380 | 7.0s | Dale drinks curdled expired milk from carton in kitchen |
| **Scene 8: Pigeon On Head** | 1380 – 1580 | 6.7s | City street, pigeon lands on head, sniffs, and leaves (shocked expression) |
| **Scene 9: Tuxedo Shop** | 1580 – 1760 | 6.0s | Tailor measuring tape runs out, giant oversized tuxedo |
| **Scene 10: Bus Ride** | 1760 – 1860 | 3.3s | Bus window reflection, city scrolling, Dale pulls down wooden roller shade |
| **Scene 11A: Back Home** | 1860 – 1930 | 2.3s | Dale back at desk looking anxious holding phone |
| **Scene 11B: Phone Panic Chat** | 1930 – 2125 | 6.5s | Dale types desperate paragraph, deletes it, types "k", sends "k", Maya replies "lol ok" |
| **Scene 11C: Transition** | 2125 – 2175 | 1.7s | Dale in bedroom preparing for choice (*"So here's where you come in"*) |
| **Scene 12: Split Voting Dilemma** | 2175 – 2450 | 9.2s | Split screen Choice A vs Choice B cliffhanger voting call to action |

---

## How to Make Future Changes

### 1. Edit the Character (Dale)
Open \`src/CharacterDale.tsx\`:
- Modify expressions: \`'smile'\`, \`'awkward'\`, \`'shocked'\`, \`'blush'\`, \`'neutral'\`, \`'drinking'\`.
- Modify clothing, colors, Crocs, rings, or body proportions.
- Change \`glowUpPercent\` (0 to 100) to see Dale progressively look better in future episodes!

### 2. Edit Dialog or Captions
Open \`src/glowupDay30Timing.json\` or \`src/KineticCaptions.tsx\`:
- \`glowupDay30Timing.json\` contains the exact start and end frame for each spoken word.
- Edit text, words, or font styling in \`KineticCaptions.tsx\`.

### 3. Render the Video
To render the video from this directory:
\`\`\`bash
node render.cjs
\`\`\`
Or from the project root:
\`\`\`bash
node remotion/legacy/render_full_video.cjs
\`\`\`
`;

fs.writeFileSync(path.join(day1Dir, 'README.md'), readmeContent, 'utf-8');
console.log('Created: day 1/README.md');

console.log('Setup of day 1 completed successfully!');
