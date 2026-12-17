const path = require('path');
const fs = require('fs');
const { execSync } = require('child_process');
const { bundle } = require('@remotion/bundler');
const { renderMedia, selectComposition } = require('@remotion/renderer');

async function main() {
  const rootDir = 'C:/Users/myoun/Desktop/codex-videogen';
  const entryPoint = path.join(require('node:path').resolve(__dirname, '..'), 'src/index.ts');
  const day2Dir = 'C:/Users/myoun/Desktop/codex-videogen/apps/potential-ai/exports/glowup-30-days/Day 2 - Episode 02 (Story Day 29 - The Shower)';
  const day2VideoDir = path.join(day2Dir, 'video');
  fs.mkdirSync(day2VideoDir, { recursive: true });

  const tempVideo = path.join(day2Dir, 'temp_video_muted.mp4');
  const finalVideo = path.join(day2Dir, 'episode_02_day_29_glowup.mp4');
  const videoInVideoDir = path.join(day2VideoDir, 'episode_02_day_29_glowup.mp4');
  const masterAudio = path.join(day2Dir, 'audio/audio.wav');
  const ffmpegExe = 'C:/Users/myoun/Desktop/codex-videogen/tools/ffmpeg/bin/ffmpeg.exe';

  console.log('1. Bundling Remotion composition for Episode 02 (Day 29 - The Shower)...');
  const bundleLocation = await bundle({
    entryPoint,
    onProgress: (progress) => {
      if (progress % 25 === 0) console.log(`Bundle progress: ${progress}%`);
    },
  });

  console.log('2. Selecting composition GlowUpDay29Full...');
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'GlowUpDay29Full',
  });

  console.log(`Composition duration: ${composition.durationInFrames} frames @ ${composition.fps} FPS (${(composition.durationInFrames / composition.fps).toFixed(2)}s)`);
  console.log('3. Rendering video frames (muted mode for rock-solid stability)...');

  const startTime = Date.now();
  let lastReportedPercent = -1;

  await renderMedia({
    composition,
    serveUrl: bundleLocation,
    codec: 'h264',
    outputLocation: tempVideo,
    overwrite: true,
    muted: true, // Bypass Windows temp audio mixing bug
    concurrency: 4,
    onProgress: ({ renderedFrames, progress }) => {
      const percent = Math.floor(progress * 100);
      if (percent % 10 === 0 && percent !== lastReportedPercent) {
        lastReportedPercent = percent;
        const elapsedSec = ((Date.now() - startTime) / 1000).toFixed(0);
        console.log(`Render progress: ${percent}% (${renderedFrames}/${composition.durationInFrames} frames) - ${elapsedSec}s elapsed`);
      }
    },
  });

  console.log('4. Video frames rendered! Now muxing high-fidelity master audio with FFmpeg...');
  const muxCmd = `"${ffmpegExe}" -y -i "${tempVideo}" -i "${masterAudio}" -c:v copy -c:a aac -b:a 192k -shortest "${finalVideo}"`;
  execSync(muxCmd, { stdio: 'inherit' });

  // Clean up temp muted video
  try {
    fs.unlinkSync(tempVideo);
  } catch (e) {}

  // Replicate to video/ subfolder
  fs.copyFileSync(finalVideo, videoInVideoDir);

  const stat = fs.statSync(finalVideo);
  const totalSec = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log('========================================');
  console.log('🎬 DAY 2 PRODUCTION RENDER COMPLETE!');
  console.log(`File: ${finalVideo}`);
  console.log(`Size: ${(stat.size / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`Duration: ${totalSec} seconds`);
  console.log('========================================');
}

main().catch((err) => {
  console.error('RENDER ERROR:', err);
  process.exit(1);
});
