// Renders concept stills of the underwater city: node shot.js  -> out/under_*.png
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = __dirname, OUT = path.join(ROOT, 'out');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf' };
const server = http.createServer((req, res) => { const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res); });
const SHOTS = JSON.parse(process.argv[2] || 'null') || [
  ['1-hero', 3, [62, 62, 150], [0, 12, -10], true],
  ['2-street', 5, [9, 11, 19], [-6, 5, -8], false],
  ['3-domes', 7, [0, 185, 175], [0, 0, -50], false],
  ['5-octopus', 4, [-24, 20, 106], [-50, 9, 52], false],
  ['6-places', 6, [14, 22, 30], [-2, 3, 0], false],
  ['4-submarine', 9, [-36, 42, 96], [-4, 14, 4], false],
];
(async () => {
  await new Promise((r) => server.listen(0, r)); fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: 720, height: 1280 }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => console.log('page exception:', e.message)); page.on('console', (m) => { if (m.type() === 'error') console.log('page:', m.text()); });
  await page.goto(`http://localhost:${server.address().port}/preview.html`); await page.waitForFunction(() => window.ready === true, null, { timeout: 300000 });
  for (const [name, t, p, l, title] of SHOTS) { await page.evaluate(([t, p, l, title]) => window.shot(t, p, l, title), [t, p, l, title]); await page.screenshot({ path: path.join(OUT, `under_${name}.png`) }); console.log('wrote', name); }
  await browser.close(); server.close();
})();
