#!/usr/bin/env node
/**
 * zeshflow-maps V3 — Zero-Dependency Chrome CDP + FFmpeg 9:16 Vertical Map Renderer
 *
 * Requires: Node 22+ (built-in WebSocket), Google Chrome/Chromium, FFmpeg.
 * (No `npm install` needed!)
 *
 * Usage:
 *   node render_geo.mjs --preview --duration 54
 *   node render_geo.mjs --html geo_studio.html --audio out/mix.wav --duration 54 --fps 30 --out out/final.mp4
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { openLocalScene } from './local_scene.mjs';

const args = process.argv.slice(2);
const hasFlag = (f) => args.includes(f);
const getArg = (f, def = null) => {
  const i = args.indexOf(f);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : def;
};

if (hasFlag('--help')) {
  console.log('node render_geo.mjs [--preview] [--html geo_studio.html] [--audio local.wav] [--duration 54] [--fps 30] [--out PATH]');
  process.exit(0);
}
const HTML_PATH = path.resolve(getArg('--html', './geo_studio.html'));
const AUDIO_PATH = getArg('--audio', null) ? path.resolve(getArg('--audio')) : null;
const OUT_PATH = path.resolve(getArg('--out', hasFlag('--preview') ? './check.jpg' : './out/final.mp4'));
const PREVIEW = hasFlag('--preview');
const WIDTH = Number(getArg('--width', '720'));
const HEIGHT = Number(getArg('--height', '1280'));
const FPS = Number(getArg('--fps', '30'));
let DURATION = Number(getArg('--duration', '0'));
if (!Number.isFinite(DURATION) || DURATION < 0 || DURATION > 120
    || !Number.isInteger(FPS) || FPS < 1 || FPS > 60
    || !Number.isInteger(WIDTH) || !Number.isInteger(HEIGHT) || WIDTH < 2 || HEIGHT < 2 || WIDTH > 2160 || HEIGHT > 3840
    || WIDTH % 2 || HEIGHT % 2) throw new Error('Invalid dimensions, frame rate, or duration.');
if (AUDIO_PATH && !fs.statSync(AUDIO_PATH).isFile()) throw new Error('Supply an existing local audio file.');


if (!DURATION && AUDIO_PATH && fs.existsSync(AUDIO_PATH)) {
  const probe = await new Promise((res, rej) => {
    const p = spawn('ffprobe', ['-v', 'error', '-protocol_whitelist', 'file,pipe', '-show_entries', 'format=duration', '-of', 'csv=p=0', AUDIO_PATH]);
    let s = '';
    p.stdout.on('data', (d) => (s += d));
    p.once('error', rej);
    p.once('close', (c) => (c === 0 ? res(parseFloat(s.trim())) : rej(new Error('ffprobe failed'))));
  });
  DURATION = Number.isFinite(probe) && probe > 0 ? probe : 45.0;
}
if (!DURATION) DURATION = 54.0;
if (DURATION > 120) throw new Error('Select a local segment no longer than 120 seconds.');
if (fs.existsSync(OUT_PATH)) throw new Error('Choose a new output path; existing renders are not overwritten.');

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

function findChrome() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const list = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  ];
  for (const c of list) if (fs.existsSync(c)) return c;
  throw new Error('Chrome/Chromium not found. Set CHROME_PATH=/path/to/chrome');
}

class CDP {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.id = 0;
    this.pending = new Map();
    this.listeners = new Map();
  }
  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((res, rej) => {
      this.ws.addEventListener('open', res, { once: true });
      this.ws.addEventListener('error', (e) => rej(new Error('CDP WS error: ' + (e.message || e))), { once: true });
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data.toString());
      if (msg.id && this.pending.has(msg.id)) {
        const { res, rej } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) rej(new Error(`${msg.error.message} (${msg.error.code})`));
        else res(msg.result);
      } else if (msg.method && this.listeners.has(msg.method)) {
        for (const fn of this.listeners.get(msg.method)) fn(msg.params);
      }
    });
  }
  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((res, rej) => {
      const time = setTimeout(() => {
        this.pending.delete(id);
        rej(new Error('The local render browser stopped responding: ' + method));
      }, 20000);
      this.pending.set(id, { res: (r) => { clearTimeout(time); res(r); }, rej: (e) => { clearTimeout(time); rej(e); } });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expression) {
    const r = await this.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) {
      throw new Error('Page JS error: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
    }
    return r.result?.value;
  }
  close() {
    for (const { rej } of this.pending.values()) rej(new Error('The local render browser closed.'));
    this.pending.clear();
    try { this.ws?.close(); } catch {}
  }
}

let cdp, server, chrome, userDataDir, previewDir, encoder;
let jsErrors = 0;
try {
  const chromePath = findChrome();
  server = await openLocalScene(HTML_PATH);
  userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'zeshflow-maps-chrome-'));
  chrome = spawn(chromePath, [
    '--headless=new', '--disable-background-networking', '--disable-dev-shm-usage',
    '--enable-webgl', '--hide-scrollbars', '--mute-audio',
    '--no-first-run', '--no-default-browser-check', '--disable-sync',
    `--user-data-dir=${userDataDir}`, `--window-size=${WIDTH},${HEIGHT}`,
    '--remote-debugging-address=127.0.0.1', '--remote-debugging-port=0', 'about:blank',
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
  const endpoint = await new Promise((resolve, reject) => {
    let buf = '';
    const timer = setTimeout(() => reject(new Error('Timed out starting sandboxed Chrome/Chromium.')), 20000);
    function complete(fn, value) { clearTimeout(timer); fn(value); }
    chrome.stderr.on('data', (chunk) => {
      buf = (buf + chunk.toString()).slice(-4000);
      const match = buf.match(/DevTools listening on (ws:\/\/127\.0\.0\.1:\d+\/\S+)/);
      if (match) complete(resolve, new URL(match[1]));
    });
    chrome.once('error', (err) => complete(reject, err));
    chrome.once('exit', (code) => complete(reject, new Error('Sandboxed Chrome exited (' + code + '): ' + buf.trim().slice(-600))));
  });
  const debugOrigin = 'http://' + endpoint.host;
  const targets = await (await fetch(`${debugOrigin}/json/list`, { signal: AbortSignal.timeout(10000) })).json();
  const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
  cdp = new CDP(pageTarget.webSocketDebuggerUrl);
  await cdp.connect();

  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  cdp.on('Runtime.exceptionThrown', (e) => {
    jsErrors++;
    console.error('PAGE EXCEPTION:', e.exceptionDetails?.exception?.description || e.exceptionDetails?.text);
  });
  cdp.on('Runtime.consoleAPICalled', (e) => {
    if (e.type === 'error') {
      jsErrors++;
      console.error('CONSOLE ERROR:', e.args.map((a) => a.value || a.description).join(' '));
    }
  });

  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: WIDTH,
    height: HEIGHT,
    deviceScaleFactor: 1,
    mobile: false,
  });

  await cdp.send('Page.navigate', { url: server.url + '?dur=' + DURATION.toFixed(3) });

  // Wait for window.__READY === true
  const t0 = Date.now();
  while (Date.now() - t0 < 25000) {
    const ready = await cdp.eval('Boolean(window.__READY)');
    if (ready) break;
    const error = await cdp.eval('window.__ZESHFLOW_ERROR');
    if (error) throw new Error(error);
    await new Promise((r) => setTimeout(r, 120));
  }
  if (!(await cdp.eval('Boolean(window.__READY)'))) {
    throw new Error('Scene timed out waiting for window.__READY === true');
  }

  if (PREVIEW) {
    // Capture 12 evenly spaced timestamps into a 4x3 QA strip
    const tmpDir = previewDir = fs.mkdtempSync(path.join(os.tmpdir(), 'zeshflow-maps-prev-'));
    const count = 12;
    for (let i = 0; i < count; i++) {
      const t = (0.02 + (0.96 * i) / (count - 1)) * DURATION;
      await cdp.eval(`window.renderAt(${t.toFixed(4)}, { showStamp: true })`);
      const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 90 });
      fs.writeFileSync(path.join(tmpDir, `f_${String(i).padStart(2, '0')}.jpg`), Buffer.from(data, 'base64'));
    }
    await new Promise((res, rej) => {
      const ff = spawn('ffmpeg', [
        '-v', 'error', '-n',
        '-i', path.join(tmpDir, 'f_%02d.jpg'),
        '-vf', 'scale=270:-1,tile=4x3:padding=4:color=black',
        '-q:v', '3',
        OUT_PATH,
      ]);
      ff.once('error', rej);
      ff.once('close', (c) => (c === 0 ? res() : rej(new Error(`ffmpeg tile exited ${c}`))));
    });
    console.log(`Preview strip written -> ${OUT_PATH} (12 frames across ${DURATION.toFixed(1)}s, backend=${await cdp.eval('window.__ZESHFLOW_BACKEND') ?? 'custom'}, jsErrors=${jsErrors})`);
  } else {
    const totalFrames = Math.max(1, Math.round(DURATION * FPS));
    const ffArgs = ['-v', 'error', '-n', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-framerate', String(FPS), '-i', 'pipe:0'];
    if (AUDIO_PATH && fs.existsSync(AUDIO_PATH)) {
      ffArgs.push('-protocol_whitelist', 'file,pipe', '-i', AUDIO_PATH, '-map', '0:v:0', '-map', '1:a:0', '-c:a', 'aac', '-b:a', '224k', '-shortest');
    } else {
      ffArgs.push('-map', '0:v:0');
    }
    ffArgs.push('-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', OUT_PATH);

    const ff = encoder = spawn('ffmpeg', ffArgs, { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((resolve, reject) => {
      ff.once('error', reject);
      ff.stdin.once('error', reject);
      ff.once('close', (code) => code === 0 ? resolve() : reject(new Error('ffmpeg exited ' + code)));
    });
    done.catch(() => {});
    const startMs = Date.now();
    for (let i = 0; i < totalFrames; i++) {
      const t = i / FPS;
      await cdp.eval(`window.renderAt(${t.toFixed(5)})`);
      const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 94 });
      const buf = Buffer.from(data, 'base64');
      if (!ff.stdin.write(buf)) {
        await Promise.race([new Promise((resolve) => ff.stdin.once('drain', resolve)), done]);
      }
      if ((i + 1) % Math.max(1, Math.floor(totalFrames / 10)) === 0 || i === totalFrames - 1) {
        const pct = Math.round(((i + 1) / totalFrames) * 100);
        const fpsEff = ((i + 1) / ((Date.now() - startMs) / 1000)).toFixed(1);
        console.log(`Render ${pct}% (${i + 1}/${totalFrames} frames @ ${fpsEff} fps)`);
      }
    }
    ff.stdin.end();
    await done;
    console.log(`Rendered -> ${OUT_PATH} (${totalFrames} frames, ${DURATION.toFixed(2)}s @ ${FPS}fps, jsErrors=${jsErrors})`);
  }
  if (jsErrors > 0) process.exitCode = 1;
} finally {
  cdp?.close();
  if (encoder?.exitCode === null) encoder.kill();
  if (chrome?.exitCode === null && chrome?.pid) {
    const exited = new Promise((resolve) => chrome.once('exit', resolve));
    chrome.kill();
    await Promise.race([exited, new Promise((resolve) => setTimeout(resolve, 1500).unref())]);
    if (chrome.exitCode === null && chrome.signalCode === null) chrome.kill('SIGKILL');
  }
  await server?.close();
  for (const dir of [previewDir, userDataDir]) {
    if (dir) fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3, retryDelay: 80 });
  }
}
