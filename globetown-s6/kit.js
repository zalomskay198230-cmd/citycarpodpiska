// THE KIT — small helpers every house model is built from (boxes, cylinders, windows, doors, bulbs, signs...).
// makeKit(THREE, live) returns K; `live` collects the things that move: blinking bulbs, spinning parts, steam.
export function makeKit(THREE, live) {
  const mats = new Map();
  const M = (color, o = {}) => {
    const key = color + JSON.stringify(o, (k, v) => (v && v.isTexture ? v.uuid : v));
    if (!o.map && mats.has(key)) return mats.get(key);
    const m = new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? (o.metal ? 0.35 : 0.8), metalness: o.metal ?? 0, flatShading: !!o.flat });
    if (o.glow) { m.emissive = new THREE.Color(color); m.emissiveIntensity = o.glow; }
    if (o.transparent) { m.transparent = true; m.opacity = o.transparent; m.depthWrite = false; }
    if (o.map) { m.map = o.map; }
    if (!o.map) mats.set(key, m); return m;
  };
  const group = () => new THREE.Group();
  const fin = (geo, color, parent, x, y, z, o = {}) => {
    const m = new THREE.Mesh(geo, M(color, o)); m.position.set(x, y, z);
    if (o.rx || o.ry || o.rz) m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
    if (o.s) m.scale.set(...o.s);
    m.castShadow = !o.transparent; m.receiveShadow = true; parent.add(m); return m;
  };
  function roundedBox(w, h, d, r) {
    const b = Math.min(r * 0.5, d * 0.25, 0.15), w2 = w - 2 * b, h2 = h - 2 * b, rc = Math.max(0.01, Math.min(r - b, w2 / 2 - 0.01, h2 / 2 - 0.01));
    const s = new THREE.Shape(); const x0 = -w2 / 2, y0 = -h2 / 2;
    s.moveTo(x0 + rc, y0); s.lineTo(x0 + w2 - rc, y0); s.quadraticCurveTo(x0 + w2, y0, x0 + w2, y0 + rc); s.lineTo(x0 + w2, y0 + h2 - rc);
    s.quadraticCurveTo(x0 + w2, y0 + h2, x0 + w2 - rc, y0 + h2); s.lineTo(x0 + rc, y0 + h2); s.quadraticCurveTo(x0, y0 + h2, x0, y0 + h2 - rc); s.lineTo(x0, y0 + rc); s.quadraticCurveTo(x0, y0, x0 + rc, y0);
    const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 6 }); g.translate(0, 0, -(d - 2 * b) / 2); return g;
  }
  const box = (p, w, h, d, c, x, y, z, o = {}) => fin(o.r ? roundedBox(w, h, d, o.r) : new THREE.BoxGeometry(w, h, d), c, p, x, y, z, o);
  const cyl = (p, rt, rb, h, c, x, y, z, o = {}) => fin(new THREE.CylinderGeometry(rt, rb, h, o.seg || 24), c, p, x, y, z, o);
  const sph = (p, r, c, x, y, z, o = {}) => { const seg = o.seg || 20; return fin(new THREE.SphereGeometry(r, seg, Math.max(3, Math.round(seg * 0.66)), 0, Math.PI * 2, 0, o.half ? Math.PI / 2 : Math.PI), c, p, x, y, z, o); };
  const cone = (p, r, h, c, x, y, z, o = {}) => fin(new THREE.ConeGeometry(r, h, o.seg || 20), c, p, x, y, z, o);
  const tor = (p, R, t, c, x, y, z, o = {}) => fin(new THREE.TorusGeometry(R, t, 10, 36, o.arc || Math.PI * 2), c, p, x, y, z, o);
  const cap = (p, r, len, c, x, y, z, o = {}) => fin(new THREE.CapsuleGeometry(r, len, 6, 14), c, p, x, y, z, o);

  const winMat = new THREE.MeshStandardMaterial({ color: 0xFFE3A0, emissive: 0xFFC860, emissiveIntensity: 1.6 });
  const white = M(0xFFFFFF);
  function win(p, x, y, z, w = 0.45, h = 0.55, ry = 0) {
    const g = group(); g.position.set(x, y, z); g.rotation.y = ry; p.add(g);
    const f = new THREE.Mesh(new THREE.BoxGeometry(w + 0.12, h + 0.12, 0.06), white); g.add(f);
    const pane = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.08), winMat); g.add(pane); return g;
  }
  function door(p, x, y, z, w, h, c, ry = 0, rx = 0) {
    const g = group(); g.position.set(x, y, z); g.rotation.set(rx, ry, 0); p.add(g);
    box(g, w, h, 0.08, c, 0, h / 2, 0); sph(g, 0.05, 0xFFD36E, w * 0.3, h * 0.48, 0.06, { metal: 0.6, seg: 8 }); return g;
  }
  const bulbCols = [0xFF5A6E, 0xFFD36E, 0x7CE38B, 0x6FB6FF, 0xFF8AD8];
  const bulbMats = bulbCols.map((c) => [0, 1, 2].map(() => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 2.2 })));
  bulbMats.forEach((row) => row.forEach((m, ph) => live.bulbMats.push({ m, ph })));
  function bulbs(p, pts, r = 0.09) { pts.forEach(([x, y, z], q) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), bulbMats[q % 5][q % 3]); m.position.set(x, y, z); p.add(m); }); }

  const fit = (font) => { const fam = /Caveat/.test(font) ? 'Caveat' : 'Inter'; return { fam, weight: fam === 'Inter' ? '800' : 'bold' }; };
  function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
  function plate(p, text, x, y, z, w, h, bg, fg, font = 'bold 40px Inter') {
    const H = 128, Wc = Math.round(H * w / h); const { fam, weight } = fit(font);
    const tex = canvasTex(Wc, H, (c) => { c.fillStyle = bg; c.fillRect(0, 0, Wc, H); c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `${weight} 100px ${fam}`; const k = Math.min(1, (Wc * 0.88) / c.measureText(text).width, (H * 0.78) / 100); c.font = `${weight} ${Math.floor(100 * k)}px ${fam}`; c.fillText(text, Wc / 2, H * 0.54); });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, emissive: 0xFFFFFF, emissiveMap: tex, emissiveIntensity: 0.25 }));
    m.position.set(x, y, z + 0.005); p.add(m); return m;
  }
  function stripeMat(c1, c2, n) { const a = '#' + new THREE.Color(c1).getHexString(), b = '#' + new THREE.Color(c2).getHexString();
    return canvasTex(256, 16, (c, w, h) => { for (let q = 0; q < n * 2; q++) { c.fillStyle = q % 2 ? b : a; c.fillRect(q * w / (n * 2), 0, w / (n * 2) + 1, h); } }); }
  const diagTex = canvasTex(64, 256, (c, w, h) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); c.fillStyle = '#E0203D'; for (let q = -4; q < 12; q++) { c.beginPath(); c.moveTo(0, q * 32); c.lineTo(w, q * 32 + 40); c.lineTo(w, q * 32 + 56); c.lineTo(0, q * 32 + 16); c.fill(); } });
  diagTex.wrapS = diagTex.wrapT = THREE.RepeatWrapping;

  function face(p, x, y, z, s = 1) {
    const g = group(); g.position.set(x, y, z); g.scale.setScalar(s); p.add(g);
    for (const sd of [-1, 1]) { sph(g, 0.16, 0x1A1A22, sd * 0.42, 0.1, 0, { seg: 12 }); sph(g, 0.05, 0xFFFFFF, sd * 0.42 + 0.05, 0.16, 0.12, { seg: 6 }); sph(g, 0.15, 0xFF9AB0, sd * 0.72, -0.18, -0.02, { s: [1, 0.6, 0.3], seg: 10 }); }
    tor(g, 0.16, 0.04, 0x1A1A22, 0, -0.08, 0.02, { arc: Math.PI, rz: Math.PI }); return g;
  }
  function shape3(p, shape, depth, c, x, y, z, o = {}) {
    const b = o.bevel || 0; const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: !!b, bevelThickness: b, bevelSize: b, bevelSegments: 3, curveSegments: 24 });
    return fin(g, c, p, x, y, z, o);
  }
  function heartShape() { const s = new THREE.Shape(); s.moveTo(0, -1); s.bezierCurveTo(-0.2, -0.75, -1, -0.35, -1, 0.25); s.bezierCurveTo(-1, 0.75, -0.4, 0.95, 0, 0.55); s.bezierCurveTo(0.4, 0.95, 1, 0.75, 1, 0.25); s.bezierCurveTo(1, -0.35, 0.2, -0.75, 0, -1); return s; }
  function heart(p, x, y, z, size, c, depth, o = {}) {
    const b = Math.min(0.12, depth * 0.15); const g = new THREE.ExtrudeGeometry(heartShape(), { depth: depth - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b / size, bevelSegments: 3, curveSegments: 20 });
    g.translate(0, 0, -(depth - 2 * b) / 2 / 1); const m = fin(g, c, p, x, y, z, { glow: o.glow ?? 0.15, ...o }); m.scale.set(size, size, 1); return m;
  }
  function cottage(wall, roof, o = {}) {
    const g = group();
    box(g, 3.6, 2.6, 3.0, wall, 0, 1.3, 0);
    const s = new THREE.Shape(); s.moveTo(-2.1, 0); s.lineTo(2.1, 0); s.lineTo(0, 1.8); s.closePath();
    const r = shape3(g, s, 3.5, roof, 0, 2.6, -1.75);
    door(g, 0, 0, 1.51, 0.8, 1.4, o.door ?? 0x8A5A34); win(g, -1.1, 1.5, 1.51, 0.6, 0.6); win(g, 1.1, 1.5, 1.51, 0.6, 0.6); win(g, 0, 3.3, 1.76, 0.4, 0.4);
    box(g, 0.4, 1.2, 0.4, 0xB0B4C0, 1.1, 3.7, -0.6);
    if (o.flowers) for (let q = 0; q < 6; q++) { sph(g, 0.14, q % 2 ? o.flowers : 0xFFFFFF, -1.6 + q * 0.18 + (q > 2 ? 2.3 : 0), 0.25, 1.75, { seg: 8 }); }
    bulbs(g, Array.from({ length: 11 }, (_, q) => [-1.75 + q * 0.35, 2.55, 1.6]), 0.09);
    return { g, top: 4.8 };
  }
  // a tower: a facade texture of lit windows, a number plate near the top, and a crown on the roof
  const facade = canvasTex(128, 128, (c) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, 128, 128); c.fillStyle = '#FFE3A0'; for (const x of [16, 72]) for (const y of [20, 76]) c.fillRect(x, y, 40, 36); });
  const facadeGlow = canvasTex(128, 128, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, 128, 128); c.fillStyle = '#FFC860'; for (const x of [16, 72]) for (const y of [20, 76]) c.fillRect(x, y, 40, 36); });
  function tower(color, h, label, crown, w = 4.0) {
    const g = group();
    const fm = (rep) => { const a = facade.clone(), b = facadeGlow.clone(); for (const t of [a, b]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.needsUpdate = true; }
      return new THREE.MeshStandardMaterial({ color, map: a, emissive: 0xFFFFFF, emissiveMap: b, emissiveIntensity: 0.9, roughness: 0.75 }); };
    const bh = h - 0.5; const geo = new THREE.BoxGeometry(w, bh, w); const side = fm([w / 1.6, bh / 1.6]), plain = M(color);
    const m = new THREE.Mesh(geo, [side, side, plain, plain, side, side]); m.position.y = bh / 2 + 0.5; m.castShadow = true; m.receiveShadow = true; g.add(m);
    box(g, w + 0.6, 0.5, w + 0.6, 0xE8E2D6, 0, 0.25, 0); box(g, w + 0.3, 0.3, w + 0.3, 0xFFFFFF, 0, h + 0.15, 0);
    door(g, 0, 0.5, w / 2 + 0.02, 0.9, 1.4, 0x3A4258); box(g, 1.6, 0.12, 0.8, 0xFFFFFF, 0, 2.05, w / 2 + 0.4);
    if (label) plate(g, label, 0, h - 1.1, w / 2 + 0.02, Math.min(w - 0.4, 0.55 * label.length + 0.9), 1.0, '#1A1D44', '#FFD36E', 'bold 40px Inter');
    crown(g, h + 0.3);
    return { g, top: h + 3.2 };
  }
  function starShape(R = 1, r = 0.45) { const s = new THREE.Shape(); for (let q = 0; q < 10; q++) { const a = Math.PI / 2 + q * Math.PI / 5, rr = q % 2 ? r : R; const x = Math.cos(a) * rr, y = Math.sin(a) * rr; q ? s.lineTo(x, y) : s.moveTo(x, y); } s.closePath(); return s; }
  const crowns = {
    heart: (c) => (g, y) => { const h = group(); h.position.y = y + 1.5; g.add(h); heart(h, 0, 0, 0, 1.1, c, 0.6, { glow: 0.6 }); spin(h, 0.8); },
    star: (c) => (g, y) => { const h = group(); h.position.y = y + 1.4; g.add(h); const m = shape3(h, starShape(1.1, 0.48), 0.4, c, 0, 0, -0.2, { glow: 1.2, bevel: 0.08 }); spin(h, 0.8); },
    roof: (c) => (g, y) => { cone(g, 2.9, 1.6, c, 0, y + 0.8, 0, { seg: 4, ry: Math.PI / 4 }); },
    snow: () => (g, y) => { const h = group(); h.position.y = y + 1.4; g.add(h); for (let q = 0; q < 3; q++) box(h, 2.2, 0.22, 0.22, 0xDFF4FF, 0, 0, 0, { rz: q * Math.PI / 3, glow: 1.2 }); spin(h, 0.6); },
  };
  function cat(color, belly, s = 1, stripe) {
    const g = group(); const c = group(); c.scale.setScalar(s); g.add(c);
    sph(c, 2.0, color, 0, 2.0, 0, { s: [1, 1.0, 0.9] }); sph(c, 1.3, belly, 0, 1.8, 0.95, { s: [1, 1.1, 0.5] });
    sph(c, 1.5, color, 0, 4.6, 0.3); for (const sd of [-1, 1]) { cone(c, 0.55, 1.0, color, sd * 0.85, 5.95, 0.2, { rz: -sd * 0.35, seg: 4 }); cone(c, 0.3, 0.55, 0xFFB3C6, sd * 0.85, 5.85, 0.38, { rz: -sd * 0.35, seg: 4 }); }
    for (const sd of [-1, 1]) { sph(c, 0.24, 0x2F9A4A, sd * 0.55, 4.85, 1.6, { seg: 12 }); sph(c, 0.11, 0x111111, sd * 0.55, 4.85, 1.8, { s: [0.5, 1, 1], seg: 8 }); for (const k of [-1, 1]) box(c, 0.8, 0.03, 0.03, 0x333333, sd * 1.15, 4.35 + k * 0.1, 1.6, { rz: sd * k * 0.15 }); }
    sph(c, 0.14, 0xFF8AA8, 0, 4.45, 1.78, { seg: 8 });
    if (stripe) for (let q = 0; q < 3; q++) box(c, 0.25, 0.08, 0.9, stripe, -0.4 + q * 0.4, 6.05, 0.1);
    const tail = tor(c, 1.1, 0.25, color, -1.6, 2.0, -0.9, { arc: Math.PI * 1.2, ry: Math.PI / 2 });
    for (const sd of [-1, 1]) sph(c, 0.55, belly, sd * 0.85, 0.35, 1.2, { s: [1, 0.6, 1.2] });
    if (s >= 0.6) { door(c, 0, 0.4, 1.47, 0.7, 1.15, 0x8A5A34); win(c, -0.7, 2.6, 1.3, 0.35, 0.35, -0.4); win(c, 0.7, 2.6, 1.3, 0.35, 0.35, 0.4); }
    return { g, top: 6.8 * s };
  }
  function cane(p, x, y, z, s) {
    const g = group(); g.position.set(x, y, z); p.add(g);
    const t = diagTex.clone(); t.repeat.set(1, 2 * s); t.needsUpdate = true;
    cyl(g, 0.17 * s, 0.17 * s, 2 * s, 0xFFFFFF, 0, s, 0, { map: t, seg: 16 });
    const t2 = diagTex.clone(); t2.repeat.set(4, 1); t2.needsUpdate = true;
    tor(g, 0.45 * s, 0.17 * s, 0xFFFFFF, -0.45 * s, 2 * s, 0, { arc: Math.PI, map: t2 }); return g;
  }
  function spin(o, speed, axis = 'y') { live.spin.push({ o, speed, axis }); }
  function windowsRing(p, r, y0, y1, seg) { for (let y = y0 + 1.2; y < y1 - 0.6; y += 1.6) { const rr = r * (1 - 0.1 * (y1 - y) / (y1 - y0)) + 0.03; const m = new THREE.Mesh(new THREE.CylinderGeometry(rr, rr, 0.45, seg, 1, true), winMat); m.position.y = y; p.add(m); } }
  let page = null;
  function pageMat() { if (page) return page; page = canvasTex(256, 352, (c, w, h) => {
    c.fillStyle = '#FFFBEF'; c.fillRect(0, 0, w, h); c.strokeStyle = '#C8A24A'; c.lineWidth = 10; c.strokeRect(14, 14, w - 28, h - 28); c.lineWidth = 3; c.strokeStyle = '#2F7A5A'; c.strokeRect(30, 30, w - 60, h - 60);
    c.fillStyle = '#C8A24A'; for (const [x, y] of [[30, 30], [w - 30, 30], [30, h - 30], [w - 30, h - 30]]) { c.beginPath(); c.arc(x, y, 10, 0, 6.28); c.fill(); }
    c.save(); c.translate(w / 2, 90); c.fillStyle = '#2F7A5A'; for (let q = 0; q < 8; q++) { c.rotate(Math.PI / 4); c.beginPath(); c.ellipse(0, 22, 9, 22, 0, 0, 6.28); c.fill(); } c.fillStyle = '#C8A24A'; c.beginPath(); c.arc(0, 0, 12, 0, 6.28); c.fill(); c.restore();
    c.strokeStyle = 'rgba(60,60,80,.35)'; c.lineWidth = 4; for (let y = 150; y < h - 50; y += 22) { c.beginPath(); for (let x = 50; x <= w - 50; x += 6) c.lineTo(x, y + Math.sin(x * 0.15 + y) * 2); c.stroke(); } }); return page; }
  function steam(p, x, y, z, q) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 8), new THREE.MeshStandardMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0.6, depthWrite: false })); p.add(m); live.steam.push({ m, x, y, z, q }); }

  return { M, box, cyl, sph, cone, tor, cap, win, door, bulbs, plate, stripeMat, face, cottage, tower, crowns, group, shape3, heart, cat, cane, spin, windowsRing, pageMat, steam, canvasTex };
}
