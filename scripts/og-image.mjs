// Draws the sharing card (public/og.png, 1200 x 630) shown when a TadaFile link is shared, with the current number of
// tools, and records that number in src/config/ogImage.json. A test compares it with the tool list, so adding tools
// without redrawing the card fails the tests. Run: node scripts/og-image.mjs  (needs Chrome; CHROME_PATH overrides it)
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { TOOLS } from '../src/config/tools.ts';
import { SUPPORTED_LOCALES } from '../src/i18n/locales.ts';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BROWSER = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const url = (p) => pathToFileURL(join(ROOT, p)).href;
const tools = TOOLS.length;
const languages = Object.keys(SUPPORTED_LOCALES).length;
const STAR = 'M12 0 L14.1 9.9 L24 12 L14.1 14.1 L12 24 L9.9 14.1 L0 12 L9.9 9.9 Z';

const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>
@font-face { font-family: 'TadaFile Logo'; src: url('${url('public/fonts/tadafile-logo.woff')}') format('woff'); font-weight: 700; }
@font-face { font-family: 'Barlow'; font-weight: 400; src: url('${url('node_modules/@fontsource/barlow/files/barlow-latin-400-normal.woff2')}'); }
@font-face { font-family: 'Barlow'; font-weight: 600; src: url('${url('node_modules/@fontsource/barlow/files/barlow-latin-600-normal.woff2')}'); }
* { margin: 0; box-sizing: border-box; }
html, body { width: 1200px; height: 630px; overflow: hidden; }
body { background: #fbfbf9; color: #141414; font-family: 'Barlow', sans-serif; position: relative; }
.bar { position: absolute; inset: 0 0 auto 0; height: 14px; display: flex; } .bar span { flex: 1; }
.bar span:nth-child(1) { background: #00a0df; } .bar span:nth-child(2) { background: #e4007c; }
.bar span:nth-child(3) { background: #ffe100; } .bar span:nth-child(4) { background: #141414; }
.word { position: absolute; left: 80px; top: 106px; display: inline-flex; align-items: flex-end; font-family: 'TadaFile Logo'; font-weight: 700;
        font-size: 150px; letter-spacing: -0.01em; line-height: 1; white-space: nowrap; }
.file { color: #e4007c; }
.i { position: relative; display: inline-block; margin-left: 0.05em; }
.spark { position: absolute; left: 50%; top: -0.17em; width: 0.5em; height: 0.5em; transform: translateX(-50%); overflow: visible; }
.spark-c { position: absolute; left: calc(50% + 0.34em); top: -0.27em; width: 0.2em; height: 0.2em; transform: translateX(-50%); }
h1 { position: absolute; left: 80px; top: 299px; font-weight: 600; font-size: 54px; line-height: 1.1; }
p { position: absolute; left: 80px; top: 381px; font-size: 34px; line-height: 50px; color: #5b5b58; }
.rule { position: absolute; left: 80px; right: 80px; top: 539px; height: 2px; background: #cfcfc8; }
.foot { position: absolute; left: 80px; right: 80px; top: 563px; display: flex; justify-content: space-between; font-size: 31px; }
.foot b { font-weight: 600; } .foot span { color: #5b5b58; }
</style></head><body>
<div class="bar"><span></span><span></span><span></span><span></span></div>
<div class="word"><span>tada</span><span class="file">f<span class="i">ı<svg class="spark" viewBox="-2 -2 28 28"><path d="${STAR}" fill="#ffe100" stroke="#141414" stroke-width="2.2" stroke-linejoin="round" paint-order="stroke"/></svg><svg class="spark-c" viewBox="0 0 24 24"><path d="${STAR}" fill="#00a0df"/></svg></span>le</span></div>
<h1>Free image and PDF tools</h1>
<p>Compress, convert, resize, edit and sign.<br>Images stay on your device. No sign-up.</p>
<div class="rule"></div>
<div class="foot"><b>tadafile.com</b><span>${languages} languages · ${tools} tools</span></div>
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), 'og-'));
const page = join(dir, 'og.html');
writeFileSync(page, html);
const PORT = 9850 + Math.floor(Math.random() * 40);
const chrome = spawn(BROWSER, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${join(dir, 'profile')}`, '--window-size=1200,630', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
try {
  let targets = [];
  for (let i = 0; i < 60; i++) { try { targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); if (targets.some((t) => t.type === 'page')) break; } catch {} await sleep(250); }
  const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let seq = 0; const pend = new Map();
  ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
  const send = (method, params = {}) => new Promise((r) => { const id = ++seq; pend.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: pathToFileURL(page).href });
  await sleep(800);
  await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => true)', awaitPromise: true });
  await sleep(300);
  const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 } });
  writeFileSync(join(ROOT, 'public/og.png'), Buffer.from(shot.result.data, 'base64'));
  writeFileSync(join(ROOT, 'src/config/ogImage.json'), JSON.stringify({ tools, languages }, null, 2) + '\n');
  console.log(`public/og.png: ${languages} languages · ${tools} tools`);
  ws.close();
} finally {
  chrome.kill();
  await sleep(300);
  try { rmSync(dir, { recursive: true, force: true }); } catch {}
}
