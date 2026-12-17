const path = require('path');
const { bundle } = require('@remotion/bundler');

async function test() {
  console.log('Starting test bundle...');
  try {
    const res = await bundle({
      entryPoint: path.join(require('node:path').resolve(__dirname, '..'), 'src/index.ts'),
      onProgress: (p) => {
        console.log(`Bundle progress: ${p}%`);
      }
    });
    console.log('Bundle succeeded!', res);
  } catch (err) {
    console.error('Bundle failed:', err);
  }
}

test();
