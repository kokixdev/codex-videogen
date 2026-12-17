const fs = require('fs');
const path = require('path');
const os = require('os');

const tempDir = os.tmpdir();
const entries = fs.readdirSync(tempDir);

let cleanedCount = 0;
let cleanedBytes = 0;

for (const entry of entries) {
  if (
    entry.startsWith('remotion-webpack-bundle-') ||
    entry.startsWith('remotion-') ||
    entry.startsWith('puppeteer_dev_chrome_profile-')
  ) {
    const fullPath = path.join(tempDir, entry);
    try {
      fs.rmSync(fullPath, { recursive: true, force: true });
      cleanedCount++;
    } catch (e) {
      // ignore in-use files
    }
  }
}

const stat = fs.statfsSync('C:/');
console.log(`Cleaned ${cleanedCount} remotion temp bundles.`);
console.log(`Free GB now: ${(stat.bavail * stat.bsize) / (1024 * 1024 * 1024)}`);
