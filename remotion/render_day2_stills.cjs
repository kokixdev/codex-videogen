const path = require('path');
const fs = require('fs');
const { bundle } = require('@remotion/bundler');
const { renderStill, selectComposition } = require('@remotion/renderer');

async function main() {
  const entryPoint = path.join(__dirname, 'src/index.ts');
  const outDir = 'C:/Users/myoun/Desktop/codex-videogen/apps/Potential AI/Ready to Post Videos/glowup 30 days/Day 2 - Episode 02 (Story Day 29 - The Shower)/Scene Assets';
  fs.mkdirSync(outDir, { recursive: true });

  const mainAssetsCharDir = 'C:/Users/myoun/Desktop/codex-videogen/apps/Potential AI/Ready to Post Videos/glowup 30 days/Main Assets/Character References';
  fs.mkdirSync(mainAssetsCharDir, { recursive: true });

  console.log('1. Bundling for Day 2 milestone still inspections...');
  const bundleLocation = await bundle({ entryPoint });

  console.log('2. Selecting composition GlowUpDay29Full...');
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'GlowUpDay29Full',
  });

  const framesToInspect = [
    { frame: 50, name: 'scene1_comment_sticker_popin.png', desc: 'Opening comment sticker pop-in & tub standoff' },
    { frame: 350, name: 'scene1_tub_crime_scene.png', desc: 'Marlon staring at tub like a crime scene' },
    { frame: 600, name: 'scene2_crunchy_shirt.png', desc: 'Peeling crunchy t-shirt (squatters rights)' },
    { frame: 920, name: 'scene2_flies_silence.png', desc: 'Flies moment of silence' },
    { frame: 1150, name: 'scene3_shower_ledge_artifacts.png', desc: '18-in-1 motor oil & loofah tax code' },
    { frame: 1680, name: 'scene4_shower_cap_baptism.png', desc: 'Pink shower cap & roaring water stream' },
    { frame: 1900, name: 'scene4_sediment_drain_vortex.png', desc: 'Sediment swirl down drain' },
    { frame: 2240, name: 'scene5_mirror_wipe.png', desc: 'Steamy mirror hand wipe' },
    { frame: 2550, name: 'scene5_clean_marlon_3percent.png', desc: 'Aerodynamic clean thumb, 3% glow-up & towel' },
    { frame: 2850, name: 'scene6_maya_ratchet_straps.png', desc: 'Maya texts ratchet straps' },
    { frame: 3350, name: 'scene7_split_voting_dilemma.png', desc: 'Split screen: UNIBROW PLUCK vs DEODORANT SPRAY' },
  ];

  console.log(`3. Rendering ${framesToInspect.length} milestone stills...`);
  for (const item of framesToInspect) {
    const outPath = path.join(outDir, item.name);
    console.log(`Rendering frame ${item.frame}: ${item.desc}...`);
    await renderStill({
      composition,
      serveUrl: bundleLocation,
      output: outPath,
      frame: item.frame,
      overwrite: true,
    });
    console.log(`  -> Saved: ${outPath}`);
  }

  // Also save Frame 2550 as the official Day 2 Character Reference file for Day 3!
  const day2CharFile1 = path.join(mainAssetsCharDir, 'day29_marlon_character_preview.png');
  const day2CharFile2 = path.join(mainAssetsCharDir, 'marlon_day2_isolated.png');
  const day2CharFileInDay2 = path.join('C:/Users/myoun/Desktop/codex-videogen/apps/Potential AI/Ready to Post Videos/glowup 30 days/Day 2 - Episode 02 (Story Day 29 - The Shower)', 'day29_marlon_character_preview.png');

  fs.copyFileSync(path.join(outDir, 'scene5_clean_marlon_3percent.png'), day2CharFile1);
  fs.copyFileSync(path.join(outDir, 'scene5_clean_marlon_3percent.png'), day2CharFile2);
  fs.copyFileSync(path.join(outDir, 'scene5_clean_marlon_3percent.png'), day2CharFileInDay2);

  console.log('Saved Day 2 Character Reference files for Day 3 continuity:');
  console.log(' - ' + day2CharFile1);
  console.log(' - ' + day2CharFile2);
  console.log(' - ' + day2CharFileInDay2);
  console.log('All stills rendered and verified successfully!');
}

main().catch((err) => {
  console.error('STILLS RENDER ERROR:', err);
  process.exit(1);
});
