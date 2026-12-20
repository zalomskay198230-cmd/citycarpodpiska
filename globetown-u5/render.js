// Renders scene.html frame by frame in headless Chromium and muxes the soundtrack.
//   node render.js stills 0 9.5 20      -> out/still_*.png
//   node render.js video [from] [to]    -> out/frames/*.jpg (resumable), then out/globetown-u5.mp4 with out/music.wav
const http = require('http'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const SCORE = require('./score.js');
const ROOT = __dirname, OUT = path.join(ROOT, 'out'), FPS = SCORE.FPS, DUR = SCORE.DURATION;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf' };
const server = http.createServer((req, res) => { const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res); });

(async () => {
  await new Promise((r) => server.listen(0, r));
  const port = server.address().port;
  fs.mkdirSync(path.join(OUT, 'frames'), { recursive: true });
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: 720, height: 1280 }, deviceScaleFactor: 1 });
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('page:', m.text()); });
  page.on('pageerror', (e) => console.log('page exception:', e.message));
  await page.goto(`http://localhost:${port}/scene.html`);
  await page.waitForFunction(() => window.ready === true, null, { timeout: 300000 });
  console.log('stats', await page.evaluate(() => window.stats()));
  const [mode, ...args] = process.argv.slice(2);
  const shot = async (t, file, type) => { await page.evaluate((t) => window.renderAt(t), t); await page.screenshot({ path: file, type, ...(type === 'jpeg' ? { quality: 93 } : {}) }); };
  if (mode === 'cover') {
    const [px, py, pz, lx, ly, lz] = (args[0] || '0,70,96,0,2,4').split(',').map(Number);
    await page.evaluate(([p, l]) => window.coverAt(28, p, l), [[px, py, pz], [lx, ly, lz]]);
    await page.screenshot({ path: path.join(OUT, 'cover-u5.png') }); console.log('wrote out/cover-u5.png');
  }
  else if (mode === 'house') {   // node render.js house @nick ...  -> out/dom-<nick>.png, a still of that resident's house
    for (const n of args) { const ok = await page.evaluate((n) => window.shotHouse(n, 12), n); if (!ok) { console.log('no house for', n); continue; } await page.screenshot({ path: path.join(OUT, `dom-${n.replace('@', '')}.png`) }); console.log('wrote dom', n); }
  }
  else if (mode === 'stills') {
    for (const a of args) { const t0 = Date.now(); await shot(+a, path.join(OUT, `still_${(+a).toFixed(2)}.png`), 'png'); console.log('still', a, Date.now() - t0, 'ms'); }
  } else if (mode === 'video') {
    const N = Math.round(DUR * FPS), from = +(args[0] || 0), to = Math.min(N, +(args[1] || N)), t0 = Date.now();
    for (let f = from; f < to; f++) { const file = path.join(OUT, 'frames', `f${String(f).padStart(4, '0')}.jpg`); if (fs.existsSync(file)) continue; await shot(f / FPS, file, 'jpeg'); if (f % 60 === 0) console.log(`${f}/${N}  ${((Date.now() - t0) / 1000).toFixed(0)}s`); }
  }
  if (mode === 'video' || mode === 'mux') {
    const music = path.join(OUT, 'music.wav'); const a = fs.existsSync(music) ? ['-i', music, '-c:a', 'aac', '-b:a', '192k'] : [];
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(FPS), '-i', path.join(OUT, 'frames', 'f%04d.jpg'), ...a, '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-shortest', path.join(OUT, 'globetown-u5.mp4')]);
    console.log('wrote out/globetown-u5.mp4');
  }
  await browser.close(); server.close();
})().catch((e) => { console.error(e); process.exit(1); });
