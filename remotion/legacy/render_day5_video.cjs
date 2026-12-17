const path = require('path');
const fs = require('fs');
const { execSync } = require('child_process');
const { bundle } = require('@remotion/bundler');
const { renderMedia, selectComposition } = require('@remotion/renderer');

async function main() {
  const rootDir = 'C:/Users/myoun/Desktop/codex-videogen';
  const entryPoint = path.join(require('node:path').resolve(__dirname, '..'), 'src/index.ts');
  const day5Dir = 'C:/Users/myoun/Desktop/codex-videogen/apps/potential-ai/exports/glowup-30-days/Day 5 - Episode 05 (Story Day 26 - The Dental Plaque Scrub)';
  const day5VideoDir = path.join(day5Dir, 'video');
  fs.mkdirSync(day5VideoDir, { recursive: true });

  const tempVideo = path.join(day5Dir, 'temp_video_muted.mp4');
  const finalVideo = path.join(day5Dir, 'episode_05_day_26_glowup.mp4');
  const videoInVideoDir = path.join(day5VideoDir, 'episode_05_day_26_glowup.mp4');
  const masterAudio = path.join(day5Dir, 'audio/audio.wav');
  const ffmpegExe = 'C:/Users/myoun/Desktop/codex-videogen/tools/ffmpeg/bin/ffmpeg.exe';
  const chromeExe = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

  const latestBundleFile = path.join(require('node:path').resolve(__dirname, '..'), 'latest_bundle.txt');
  let bundleLocation = null;
  if (fs.existsSync(latestBundleFile)) {
    const candidate = fs.readFileSync(latestBundleFile, 'utf8').trim();
    if (fs.existsSync(candidate)) {
      bundleLocation = candidate;
    }
  }

  if (!bundleLocation) {
    console.log('1. Bundling Remotion composition for Episode 05 (Day 26 - The Dental Plaque Scrub)...');
    bundleLocation = await bundle({
      entryPoint,
      onProgress: (progress) => {
        if (progress % 25 === 0) console.log(`Bundle progress: ${progress}%`);
      },
    });
    fs.writeFileSync(latestBundleFile, bundleLocation, 'utf8');
  } else {
    console.log('1. Reusing verified Remotion bundle:', bundleLocation);
  }

  console.log('2. Selecting composition GlowUpDay26Full with local Chrome...');
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'GlowUpDay26Full',
    browserExecutable: chromeExe,
  });

  console.log(`Composition duration: ${composition.durationInFrames} frames (${composition.durationInFrames / composition.fps}s) @ ${composition.fps} FPS`);

  console.log('3. Rendering video frames (rock-solid stability with jpeg frames & concurrency: 2)...');
  let lastLoggedProgress = -1;
  await renderMedia({
    composition,
    serveUrl: bundleLocation,
    codec: 'h264',
    outputLocation: tempVideo,
    muted: true,
    browserExecutable: chromeExe,
    concurrency: 2,
    imageFormat: 'jpeg',
    jpegQuality: 95,
    onProgress: ({ progress }) => {
      const p = Math.floor(progress * 100);
      if (p % 5 === 0 && p !== lastLoggedProgress) {
        lastLoggedProgress = p;
        console.log(`Render progress: ${p}%`);
      }
    },
  });

  console.log('4. Muxing master narration audio (audio/audio.wav) with FFmpeg...');
  if (!fs.existsSync(masterAudio)) {
    throw new Error(`Master audio file not found at ${masterAudio}`);
  }

  // FFmpeg muxing
  const ffmpegCmd = `"${ffmpegExe}" -y -i "${tempVideo}" -i "${masterAudio}" -c:v copy -c:a aac -b:a 192k -shortest "${finalVideo}"`;
  console.log(`Executing FFmpeg command...`);
  execSync(ffmpegCmd, { stdio: 'inherit' });

  // Copy to video/ subfolder for standardized distribution
  console.log(`Copying master to ${videoInVideoDir}...`);
  fs.copyFileSync(finalVideo, videoInVideoDir);

  // Clean up temp muted video
  if (fs.existsSync(tempVideo)) {
    fs.unlinkSync(tempVideo);
  }

  console.log(`\n=======================================================`);
  console.log(`SUCCESS! Master production video rendered:`);
  console.log(`1. ${finalVideo}`);
  console.log(`2. ${videoInVideoDir}`);
  console.log(`=======================================================\n`);
}

main().catch((err) => {
  console.error('Fatal render error:', err);
  process.exit(1);
});
