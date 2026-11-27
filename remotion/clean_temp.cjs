const fs = require('fs');
const path = require('path');
const os = require('os');

const tempDir = os.tmpdir();
const files = fs.readdirSync(tempDir);
let freed = 0;
for (const f of files) {
  if (f.startsWith('remotion-webpack-bundle-')) {
    const fullPath = path.join(tempDir, f);
    try {
      fs.rmSync(fullPath, { recursive: true, force: true });
      freed++;
    } catch (e) {}
  }
}
console.log(`Cleaned ${freed} old remotion bundles.`);
