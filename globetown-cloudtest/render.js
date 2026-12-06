// Renders scene.html frame by frame in headless Chromium and encodes the MP4.
//   node render.js stills 0 3 6.5 9   -> out/still_*.png
//   node render.js video              -> out/frames/*.jpg, out/cloudtest.mp4
const http = require('http'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const ROOT = __dirname, OUT = path.join(ROOT, 'out'), FPS = 30, DUR = 12;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf' };
const server = http.createServer((req, res) => { const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res); });

(async () => {
  await new Promise((r) => server.listen(0, r));
  const port = server.address().port;
  fs.mkdirSync(path.join(OUT, 'frames'), { recursive: true });
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: 720, height: 1280 }, deviceScaleFactor: 1 });
  page.on('console', (m) => { if (m.type() === 'error') console.log('page error:', m.text()); });
  page.on('pageerror', (e) => console.log('page exception:', e.message));
  await page.goto(`http://localhost:${port}/scene.html`);
  await page.waitForFunction(() => window.ready === true, null, { timeout: 120000 });
  const [mode, ...args] = process.argv.slice(2);
  const shot = async (t, file, type) => { await page.evaluate((t) => window.renderAt(t), t); await page.screenshot({ path: file, type, ...(type === 'jpeg' ? { quality: 93 } : {}) }); };
  if (mode === 'stills') {
    for (const a of args) { const t0 = Date.now(); await shot(+a, path.join(OUT, `still_${(+a).toFixed(2)}.png`), 'png'); console.log('still', a, Date.now() - t0, 'ms'); }
  } else {
    const N = Math.round(DUR * FPS), t0 = Date.now();
    for (let f = 0; f < N; f++) { await shot(f / FPS, path.join(OUT, 'frames', `f${String(f).padStart(4, '0')}.jpg`), 'jpeg'); if (f % 30 === 0) console.log(`${f}/${N}  ${((Date.now() - t0) / 1000).toFixed(0)}s`); }
    const music = path.join(ROOT, '..', 'globetown-ep8', 'out', 'music.wav');
    const a = fs.existsSync(music) ? ['-ss', '15.3', '-t', String(DUR), '-i', music, '-af', `afade=t=in:d=0.4,afade=t=out:st=${DUR - 1}:d=1`, '-c:a', 'aac', '-b:a', '160k'] : [];
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(FPS), '-i', path.join(OUT, 'frames', 'f%04d.jpg'), ...a, '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-shortest', path.join(OUT, 'cloudtest.mp4')]);
    console.log('wrote out/cloudtest.mp4');
  }
  await browser.close(); server.close();
})().catch((e) => { console.error(e); process.exit(1); });
