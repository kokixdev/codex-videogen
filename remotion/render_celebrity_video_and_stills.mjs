import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import path from 'path';
import fs from 'fs';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  const compId = process.argv[2];
  const publicFolder = process.argv[3];
  const targetArchiveFolder = process.argv[4];

  if (!compId || !publicFolder || !targetArchiveFolder) {
    console.error('Usage: node render_celebrity_video_and_stills.mjs <CompositionId> <publicFolder> <targetArchiveFolder>');
    process.exit(1);
  }

  const baseDir = path.resolve(__dirname, '..');
  const remotionRoot = path.resolve(__dirname, 'src/index.ts');
  const rendersDir = path.resolve(baseDir, 'renders');
  if (!fs.existsSync(rendersDir)) {
    fs.mkdirSync(rendersDir, { recursive: true });
  }

  const cleanFolder = targetArchiveFolder.replace(/^[\\"]+|[\\"]+$/g, '').trim();
  const cleanPrefix = publicFolder.replace('-ranking', '').replace(/-/g, '_');
  const possibleTimingPaths = [
    path.resolve(__dirname, `src/${cleanPrefix}RankingTiming.json`),
    path.resolve(__dirname, `src/${publicFolder.replace('-model-ranking', '')}RankingTiming.json`),
    path.resolve(__dirname, `src/johnRankingTiming.json`),
    path.resolve(__dirname, `src/marlonStreamerTiming.json`),
    path.resolve(__dirname, `src/leonardoRankingTiming.json`),
    path.resolve(baseDir, `apps/Potential AI/Ready to Post Videos/glowup-rank/${cleanFolder}/timing.json`),
  ];
  const timingPath = possibleTimingPaths.find(p => fs.existsSync(p));
  
  let timingData = null;
  if (timingPath && fs.existsSync(timingPath)) {
    timingData = JSON.parse(fs.readFileSync(timingPath, 'utf-8'));
  }

  const outMp4Name = `${publicFolder.replace('-ranking', '')}-looksmaxxing-ranking.mp4`;
  const outMp4Path = path.join(rendersDir, outMp4Name);

  console.log(`\n=======================================================`);
  console.log(`Rendering: ${compId} (${publicFolder})`);
  console.log(`=======================================================`);

  console.log('1. Bundling Remotion project...');
  const bundleLocation = await bundle({ entryPoint: remotionRoot });

  console.log(`2. Selecting composition: ${compId}...`);
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: compId,
  });

  console.log(`3. Rendering video (${composition.durationInFrames} frames) to ${outMp4Path}...`);
  const startTime = Date.now();
  const tempSilentVideo = path.join(rendersDir, `temp_silent_${outMp4Name}`);
  let lastPct = -1;
  await renderMedia({
    composition,
    serveUrl: bundleLocation,
    codec: 'h264',
    concurrency: 2,
    chromiumOptions: {
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--disable-gpu']
    },
    muted: true,
    fastStart: false,
    disallowParallelEncoding: true,
    outputLocation: tempSilentVideo,
    onProgress: ({ renderedFrames, progress }) => {
      const pct = Math.floor(progress * 100);
      if (pct !== lastPct && pct % 10 === 0) {
        lastPct = pct;
        console.log(`   Render progress: ${pct}% (${renderedFrames} frames)`);
      }
    },
  });

  const audioPath = path.resolve(__dirname, `public/${publicFolder}/audio.mp3`);
  console.log(`   Muxing audio track with ffmpeg from ${audioPath}...`);
  if (fs.existsSync(audioPath)) {
    execSync(`ffmpeg -y -hide_banner -loglevel error -i "${tempSilentVideo}" -i "${audioPath}" -c:v copy -c:a aac -b:a 192k -shortest "${outMp4Path}"`, { stdio: 'inherit' });
    try { fs.unlinkSync(tempSilentVideo); } catch (e) {}
  } else {
    fs.renameSync(tempSilentVideo, outMp4Path);
  }
  const renderSec = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log(`   Video rendered successfully in ${renderSec}s: ${outMp4Path}`);

  // 4. Render Stills
  const stillsDir = path.resolve(__dirname, `public/${publicFolder}/stills`);
  if (!fs.existsSync(stillsDir)) {
    fs.mkdirSync(stillsDir, { recursive: true });
  }

  console.log('4. Rendering 7 verification stills...');
  const scenes = timingData?.scenes || [];
  const getSceneFrame = (tierName, defaultFrame) => {
    const sc = scenes.find(s => s.tier === tierName || s.activeTier === tierName || s.id === tierName || (s.id && s.id.toLowerCase().includes(`tier_${tierName.toLowerCase()}`)));
    if (sc) {
      const start = sc.startFrame ?? sc.start ?? defaultFrame;
      return Math.round(start + 80);
    }
    return defaultFrame;
  };

  const summaryScene = scenes.find(s => s.id === 'summary' || s.id === 'scene6_summary' || (s.id && s.id.includes('summary')));
  const summaryFrame = Math.round((summaryScene?.startFrame ?? summaryScene?.start ?? Math.floor(composition.durationInFrames * 0.88)) + 30);

  const outroScene = scenes.find(s => s.id === 'outro_cta' || s.id === 'cta' || s.id === 'scene7_outro' || (s.id && s.id.includes('outro')));
  const outroFrame = Math.round((outroScene?.startFrame ?? outroScene?.start ?? Math.floor(composition.durationInFrames * 0.96)) + 30);

  const stillsFrames = [
    { name: '01_hook_baseline_callouts.png', frame: Math.min(100, composition.durationInFrames - 1) },
    { name: '02_tier_c_skin_callout.png', frame: Math.min(getSceneFrame('C', 700), composition.durationInFrames - 1) },
    { name: '03_tier_b_jawline_callouts.png', frame: Math.min(getSceneFrame('B', 1200), composition.durationInFrames - 1) },
    { name: '04_tier_a_hunter_eyes_callouts.png', frame: Math.min(getSceneFrame('A', 1650), composition.durationInFrames - 1) },
    { name: '05_tier_s_peak_model_callouts.png', frame: Math.min(getSceneFrame('S', 2050), composition.durationInFrames - 1) },
    { name: '06_summary_tier_glide.png', frame: Math.min(summaryFrame, composition.durationInFrames - 1) },
    { name: '07_outro_potential_ai_cta.png', frame: Math.min(outroFrame, composition.durationInFrames - 1) },
  ];

  for (const sf of stillsFrames) {
    const stillOut = path.join(stillsDir, sf.name);
    console.log(`   Extracting still at frame ${sf.frame} -> ${sf.name}...`);
    await renderStill({
      composition,
      serveUrl: bundleLocation,
      output: stillOut,
      frame: Math.min(sf.frame, composition.durationInFrames - 1),
    });
  }
  console.log('   All 7 stills extracted successfully!');

  // 5. Package into apps/Potential AI/Ready to Post Videos/glowup-rank/<targetArchiveFolder>
  console.log(`5. Packaging archive into ${cleanFolder}...`);
  const archiveDir = path.join(baseDir, 'apps', 'Potential AI', 'Ready to Post Videos', 'glowup-rank', cleanFolder);
  const archiveAssetsDir = path.join(archiveDir, 'assets');
  const archiveStillsDir = path.join(archiveAssetsDir, 'stills');
  fs.mkdirSync(archiveStillsDir, { recursive: true });

  // Copy final render
  fs.copyFileSync(outMp4Path, path.join(archiveDir, 'final_render.mp4'));

  // Copy component tsx
  const tsxSrc = path.resolve(__dirname, `src/${compId}.tsx`);
  if (fs.existsSync(tsxSrc)) {
    fs.copyFileSync(tsxSrc, path.join(archiveDir, 'Composition.tsx'));
  }

  // Copy captions and timing
  if (timingPath && fs.existsSync(timingPath)) {
    fs.copyFileSync(timingPath, path.join(archiveDir, 'timing.json'));
  }
  const possibleCaptionPaths = [
    path.resolve(__dirname, `src/${cleanPrefix}RankingCaptions.json`),
    path.resolve(__dirname, `src/${publicFolder.replace('-model-ranking', '')}RankingCaptions.json`),
    path.resolve(__dirname, `src/johnRankingCaptions.json`),
    path.resolve(__dirname, `src/marlonStreamerCaptions.json`),
    path.resolve(__dirname, `src/leonardoRankingCaptions.json`),
    path.resolve(archiveDir, 'captions.json'),
  ];
  const capSrc = possibleCaptionPaths.find(p => fs.existsSync(p));
  if (capSrc && fs.existsSync(capSrc)) {
    fs.copyFileSync(capSrc, path.join(archiveDir, 'captions.json'));
  }

  // Copy assets from public/<publicFolder>
  const pubDir = path.resolve(__dirname, `public/${publicFolder}`);
  if (fs.existsSync(pubDir)) {
    const pubFiles = fs.readdirSync(pubDir);
    for (const f of pubFiles) {
      const fp = path.join(pubDir, f);
      if (fs.statSync(fp).isFile()) {
        fs.copyFileSync(fp, path.join(archiveAssetsDir, f));
      }
    }
  }

  // Copy stills
  for (const sf of stillsFrames) {
    const sfp = path.join(stillsDir, sf.name);
    if (fs.existsSync(sfp)) {
      fs.copyFileSync(sfp, path.join(archiveStillsDir, sf.name));
    }
  }

  // 6. Clean up temporary Remotion bundle to preserve disk space
  if (bundleLocation && fs.existsSync(bundleLocation)) {
    try {
      fs.rmSync(bundleLocation, { recursive: true, force: true });
      console.log(`6. Cleaned up temporary Remotion bundle: ${bundleLocation}`);
    } catch (e) {
      console.warn('Could not remove bundle:', e.message);
    }
  }

  console.log(`\n🎉 Packaging COMPLETE for ${compId} -> ${targetArchiveFolder}!\n`);
}

main().catch((err) => {
  console.error('Error rendering celebrity video:', err);
  process.exit(1);
});
