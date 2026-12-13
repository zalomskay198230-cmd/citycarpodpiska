// SERIES 8 HOUSES — the new orders from the comments under series 7.
// Same rules as models.js: front faces +z, base at y = 0, footprint about 5 x 5, each returns { g, top }.
export function makeModels8(THREE, K, B, live) {
  const { box, cyl, sph, cone, tor, cap, win, door, bulbs, plate, cottage, tower, crowns, group, shape3, heart, cat, spin } = K;
  const flag = B._flag, lathe = B._lathe, wrap = B._wrap, flap = B._flap, recolor = B._recolor, starSolid = B._starSolid, puffs = B._puffs;
  const PI = Math.PI;
  const gd = { metal: 0.3, rough: 0.35, glow: 0.18 };
  const tri = (p, w, h, d, c, x, y, z, o = {}) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath(); return shape3(p, s, d, c, x, y, z - d / 2, o); };
  const fir = (p, x, z, s = 1, y = 0) => { cyl(p, 0.12 * s, 0.15 * s, 0.5 * s, 0x7A4E2A, x, y + 0.25 * s, z); for (let q = 0; q < 3; q++) cone(p, (0.9 - q * 0.22) * s, 0.9 * s, 0x2E8A4E, x, y + (0.8 + q * 0.5) * s, z, { seg: 8, flat: true }); };
  const palm = (p, x, z, h = 2.4) => { cyl(p, 0.1, 0.14, h, 0x8A6A4A, x, h / 2, z, { rz: 0.1 }); for (let q = 0; q < 6; q++) { const a = q / 6 * 6.28; box(p, 1.0, 0.05, 0.25, 0x3EA84A, x + Math.cos(a) * 0.45, h - 0.05, z + Math.sin(a) * 0.45, { ry: -a, rz: -0.4 }); } };
  const pool = (p, x, z, w, d) => { box(p, w + 0.3, 0.14, d + 0.3, 0xFFFFFF, x, 0.07, z); box(p, w, 0.12, d, 0x3AC8E8, x, 0.1, z, { glow: 0.35 }); };
  const chairTable = (p, x, z, c) => { cyl(p, 0.45, 0.45, 0.06, c, x, 0.75, z, { seg: 16 }); cyl(p, 0.05, 0.05, 0.75, 0x8A8E9A, x, 0.38, z);
    for (const a of [0, PI / 2, PI, -PI / 2]) { const cx = x + Math.cos(a) * 0.75, cz = z + Math.sin(a) * 0.75; box(p, 0.35, 0.05, 0.35, c, cx, 0.42, cz); box(p, 0.05, 0.4, 0.35, c, cx + Math.cos(a) * 0.17, 0.62, cz, { ry: -a }); for (const d of [-0.13, 0.13]) cyl(p, 0.02, 0.02, 0.42, 0x8A8E9A, cx + d, 0.21, cz); } };

  B._FLAGS.tr = (c, w, h) => { c.fillStyle = '#E30A17'; c.fillRect(0, 0, w, h); c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(w * 0.38, h / 2, h * 0.25, 0, 6.29); c.fill(); c.fillStyle = '#E30A17'; c.beginPath(); c.arc(w * 0.42, h / 2, h * 0.2, 0, 6.29); c.fill();
    c.fillStyle = '#FFFFFF'; c.beginPath(); for (let q = 0; q < 10; q++) { const a = -PI / 2 + q * PI / 5, r = q % 2 ? h * 0.05 : h * 0.12; c.lineTo(w * 0.6 + Math.cos(a) * r, h / 2 + Math.sin(a) * r); } c.fill(); };
  B._FLAGS.pt = (c, w, h) => { c.fillStyle = '#046A38'; c.fillRect(0, 0, w * 0.4, h); c.fillStyle = '#DA291C'; c.fillRect(w * 0.4, 0, w * 0.6, h); c.fillStyle = '#FFE900'; c.beginPath(); c.arc(w * 0.4, h / 2, h * 0.22, 0, 6.29); c.fill(); };

  // ======================= the first house =======================
  B.firStar = () => { const g = group(); // for @kuklinamilana29: a fir tree as tall as a 100-storey house, with a huge glowing star on top, lights spiralling up, gifts at the foot
    cyl(g, 0.9, 1.1, 1.6, 0x7A4E2A, 0, 0.8, 0); for (let q = 0; q < 12; q++) { const r = 3.4 - q * 0.25, y = 1.5 + q * 2.6; cone(g, r, 3.6, 0x2E8A4E, 0, y + 1.8, 0, { seg: 12, flat: true }); cone(g, r * 0.45, 0.7, 0xFFFFFF, 0, y + 3.1, 0, { seg: 12 }); }
    const bc = [0xFF5A8A, 0xFFD36E, 0x6FB6FF, 0xE8203A, 0xB48AF2]; for (let q = 0; q < 40; q++) { const t = q / 40, a = q * 2.4, r = 3.0 * (1 - t * 0.85); sph(g, 0.28 - t * 0.12, bc[q % 5], Math.cos(a) * r, 2.0 + t * 30, Math.sin(a) * r, { seg: 10, metal: 0.3, rough: 0.3 }); }
    bulbs(g, Array.from({ length: 110 }, (_, q) => { const t = q / 110, a = t * 6.28 * 12, r = 3.2 * (1 - t * 0.85); return [Math.cos(a) * r, 2.0 + t * 31, Math.sin(a) * r]; }), 0.12);
    const st = group(); st.position.set(0, 36.6, 0); g.add(st); starSolid(st, 2.6, 0.7, 0xFFD36E, 0, 0, 0, { metal: 0.3, rough: 0.3, glow: 1.4 }); spin(st, 0.5);
    for (let q = 0; q < 16; q++) { const a = q / 16 * 6.28; const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.22), new THREE.MeshStandardMaterial({ color: 0xFFFFFF, emissive: 0xFFF0B0, emissiveIntensity: 3 })); s.position.set(Math.cos(a) * 3.6, Math.sin(a) * 3.6, 0); st.add(s); }
    for (const [x, z, c] of [[-2.8, 2.4, 0xE8203A], [2.6, 2.6, 0x6FB6FF], [-3.6, -0.6, 0xFFD36E], [3.4, -1.0, 0xFF8AD8], [0, 3.6, 0x7CE38B]]) { box(g, 0.9, 0.8, 0.9, c, x, 0.4, z); box(g, 0.95, 0.12, 0.95, 0xFFFFFF, x, 0.6, z); box(g, 0.12, 0.82, 0.95, 0xFFFFFF, x, 0.41, z); }
    plate(g, '100', 0, 2.6, 3.2, 1.3, 0.6, '#1A1D44', '#FFD36E'); door(g, 0, 0, 1.12, 0.8, 1.3, 0x5A3A28); return { g, top: 40.0 }; };

  // ======================= new orders =======================
  B.santaWorkshop2 = () => wrap(B.santaWorkshop(), 1.15);
  B.policeAgain = () => wrap(B.police(), 1.1);
  B.villaMega = () => { const g = group(); // the coolest house: a white two-storey villa with glass walls, a pool with palms and a big floodlit football pitch
    box(g, 3.6, 1.6, 2.2, 0xFFFFFF, -0.9, 0.8, -1.6); box(g, 2.8, 1.4, 2.2, 0xFFFFFF, -0.5, 2.3, -1.6); for (const [y, w] of [[1.66, 3.8], [3.06, 3.0]]) box(g, w, 0.14, 2.4, 0x3A3E4A, y < 2 ? -0.9 : -0.5, y, -1.6);
    box(g, 3.0, 1.1, 0.06, 0xBFE6FF, -0.9, 0.8, -0.49, { glow: 0.6 }); box(g, 2.2, 0.9, 0.06, 0xBFE6FF, -0.5, 2.3, -0.49, { glow: 0.6 }); pool(g, 1.9, -1.6, 1.4, 2.0); palm(g, 2.9, -2.6, 2.2);
    for (let q = 0; q < 8; q++) box(g, 6.6 / 8, 0.08, 3.0, q % 2 ? 0x3EA84A : 0x4AB856, -3.3 + 6.6 / 16 + q * 6.6 / 8, 0.04, 1.4); box(g, 0.05, 0.1, 3.0, 0xFFFFFF, 0, 0.09, 1.4); tor(g, 0.5, 0.03, 0xFFFFFF, 0, 0.09, 1.4, { rx: PI / 2 });
    for (const sd of [-1, 1]) { const gl = group(); gl.position.set(sd * 3.1, 0, 1.4); g.add(gl); for (const z of [-0.6, 0.6]) cyl(gl, 0.04, 0.04, 0.8, 0xFFFFFF, 0, 0.4, z); cyl(gl, 0.04, 0.04, 1.2, 0xFFFFFF, 0, 0.8, 0, { rx: PI / 2 }); }
    for (const x of [-3.4, 3.4]) { cyl(g, 0.06, 0.06, 4.0, 0xC9CED8, x, 2.0, 3.0); box(g, 0.8, 0.4, 0.15, 0xFFFFFF, x, 4.0, 3.0, { glow: 2 }); } const b = B.soccerBall(); b.g.scale.setScalar(0.09); b.g.position.set(0.8, 0.08, 1.7); g.add(b.g);
    return { g, top: 4.6 }; };
  B.poolTower = () => { const g = group(); // the coolest house with a pool: a stepped glass mansion with a rooftop pool, a twisting water slide down into a big pool below
    box(g, 3.8, 1.8, 2.8, 0xF4F0E8, -0.4, 0.9, -0.6); box(g, 3.0, 1.6, 2.4, 0xE8E0D0, -0.6, 2.6, -0.8); box(g, 2.2, 1.4, 2.0, 0xF4F0E8, -0.8, 4.1, -1.0);
    for (const [y, w, z] of [[0.9, 3.4, 0.81], [2.6, 2.6, 0.41], [4.1, 1.8, 0.01]]) box(g, w, y === 0.9 ? 1.2 : 1.0, 0.06, 0xBFE6FF, y === 0.9 ? -0.4 : y === 2.6 ? -0.6 : -0.8, y, z, { glow: 0.6 });
    box(g, 1.8, 0.12, 1.6, 0x3AC8E8, -0.8, 4.86, -1.0, { glow: 0.4 }); pool(g, 1.4, 1.8, 2.6, 1.6);
    const pts = Array.from({ length: 30 }, (_, q) => { const t = q / 29, a = t * PI * 2.2; return new THREE.Vector3(1.5 + Math.cos(a) * 0.9, 4.8 - t * 4.5, -0.5 + Math.sin(a) * 0.9 + t * 1.6); });
    const sl = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.25, 8), new THREE.MeshStandardMaterial({ color: 0xFFB020, roughness: 0.4 })); sl.castShadow = true; g.add(sl); cyl(g, 0.08, 0.08, 4.8, 0xC9CED8, 1.5, 2.4, -0.5);
    palm(g, -2.6, 1.8, 2.4); palm(g, 2.9, 0.2, 2.0); door(g, -1.6, 0, 0.82, 0.7, 1.1, 0xFFFFFF); return { g, top: 5.6 }; };
  B.whiteHouseKG = () => { const g = group(); // the White House of Kyrgyzstan: a big white presidential building, tall window strips, a wide stair, the flag of Kyrgyzstan on top
    box(g, 4.8, 0.4, 3.4, 0xE8E2D6, 0, 0.2, 0); box(g, 4.4, 5.2, 2.8, 0xFFFFFF, 0, 3.0, -0.2); box(g, 3.2, 0.6, 2.0, 0xFFFFFF, 0, 5.9, -0.2); box(g, 4.6, 0.25, 3.0, 0xE8E2D6, 0, 5.6, -0.2);
    for (let q = 0; q < 9; q++) box(g, 0.22, 4.4, 0.06, 0x6A8AB8, -1.8 + q * 0.45, 3.0, 1.21, { glow: 0.25 }); for (let q = 0; q < 5; q++) box(g, 2.4 - q * 0.1, 0.12, 0.3, 0xE8E2D6, 0, 0.44 + q * 0.12, 1.9 - q * 0.3);
    door(g, 0, 0.4, 1.22, 0.9, 1.3, 0x3A4258); flag(g, 'kg', 0, 6.2, -0.2, 1.8, 1.2, 2.4); for (const x of [-2.6, 2.6]) fir(g, x, 1.8, 0.9); return { g, top: 9.0 }; };
  B.mercedes = () => { const g = group(); // a Mercedes house: a big black-silver car with the three-pointed star on the grille and a star on the roof
    const c = group(); c.rotation.y = 0.5; g.add(c); box(c, 5.2, 1.1, 2.4, 0x1A1A22, 0, 1.0, 0, { r: 0.45, metal: 0.5, rough: 0.25 }); box(c, 2.8, 0.9, 2.1, 0x1A1A22, -0.3, 1.9, 0, { r: 0.4, metal: 0.5, rough: 0.25 }); box(c, 2.6, 0.7, 2.15, 0x6A7A8A, -0.3, 1.95, 0, { r: 0.3, metal: 0.6 });
    for (const x of [-1.7, 1.7]) for (const z of [-1.2, 1.2]) { cyl(c, 0.55, 0.55, 0.4, 0x111111, x, 0.55, z, { rx: PI / 2, seg: 16 }); cyl(c, 0.32, 0.32, 0.42, 0xC9CED8, x, 0.55, z, { rx: PI / 2, seg: 12, metal: 0.8 }); }
    box(c, 0.06, 0.6, 1.4, 0xC9CED8, 2.62, 1.0, 0, { metal: 0.8 }); for (const z of [-0.95, 0.95]) box(c, 0.06, 0.2, 0.45, 0xFFFFF0, 2.62, 1.15, z, { glow: 2 });
    const st = (p, x, y, z, r, ry) => { const s = group(); s.position.set(x, y, z); s.rotation.y = ry; p.add(s); tor(s, r, r * 0.12, 0xE8EEF6, 0, 0, 0, { metal: 0.8 }); for (let q = 0; q < 3; q++) box(s, r * 0.12, r, r * 0.1, 0xE8EEF6, Math.sin(q * 2.094) * r * 0.5, Math.cos(q * 2.094) * r * 0.5, 0, { rz: -q * 2.094, metal: 0.8 }); return s; };
    st(c, 2.68, 1.0, 0, 0.25, PI / 2); const big = st(c, -0.3, 3.2, 0, 0.7, 0); spin(big, 0.8); door(c, -0.3, 0.55, 1.21, 0.8, 1.0, 0x2A2A34); return { g, top: 4.2 }; };
  B.catPool = () => { const g = group(); const m = cat(0xF4F0EA, 0xFFFFFF, 0.9, 0x9A9EA8); m.g.position.x = -0.9; g.add(m.g); pool(g, 2.0, 0.6, 1.6, 3.0); // a cat house with a pool right next to it, a beach ball and a little ladder
    sph(g, 0.3, 0xFF5A8A, 2.0, 0.42, 0.2, { seg: 12 }); for (const x of [1.4, 1.7]) cyl(g, 0.03, 0.03, 0.8, 0xC9CED8, x, 0.4, 2.0); door(g, -0.9, 0.1, 1.3, 0.55, 0.9, 0x8A5A34, 0, -0.3); return { g, top: 6.2 }; };
  B.towerMega = () => { const g = group(); // a really 100 000-floor tower: a slender silver needle so tall it pierces the clouds, rings of light, a star far up top
    const h = 70; for (let q = 0; q < 7; q++) { const r = 2.2 - q * 0.26, y0 = q * 10; cyl(g, r, r + 0.2, 10, 0xB8D8F0, 0, y0 + 5, 0, { seg: 8, metal: 0.5, rough: 0.25 }); tor(g, r + 0.15, 0.12, 0xFFFFFF, 0, y0 + 10, 0, { rx: PI / 2, glow: 1.5 }); for (let k = 1; k < 10; k += 1.1) for (const a of [0, 0.8, -0.8]) win(g, Math.sin(a) * (r + 0.1), y0 + k, Math.cos(a) * (r + 0.1), 0.25, 0.4, a); }
    puffs(g, [[1.8, 30, 1.0, 1.6], [-1.6, 31, -0.8, 1.8], [0.4, 31.5, -2.0, 1.4], [-0.8, 29.5, 1.8, 1.3], [2.0, 48, -0.6, 1.4], [-1.8, 49, 0.8, 1.5]], 0xFFFFFF);
    cone(g, 0.4, 6, 0xE8EEF6, 0, h + 3, 0, { seg: 8, metal: 0.6 }); crowns.star(0xFFD36E)(g, h + 5.5); plate(g, '100000', 0, 2.4, 2.32, 2.6, 0.8, '#1A1D44', '#FFD36E'); door(g, 0, 0, 2.33, 0.9, 1.3, 0x3A4258); return { g, top: h + 8.5 }; };
  B.bmwM5 = () => { const g = group(); const bl = 0x4A5A6A; // a BMW M5 house: a grey four-door sports sedan with the blue-white roundel, M5 badge and big wheels
    const c = group(); c.rotation.y = -0.5; g.add(c); box(c, 5.4, 0.8, 2.4, bl, 0, 0.95, 0, { r: 0.35, metal: 0.5, rough: 0.25 }); box(c, 2.8, 0.6, 2.1, bl, -0.3, 1.7, 0, { r: 0.3, metal: 0.5, rough: 0.25 }); box(c, 2.6, 0.45, 2.15, 0x2A3A4A, -0.3, 1.72, 0, { r: 0.2, metal: 0.6 });
    for (const x of [-1.7, 1.7]) for (const z of [-1.2, 1.2]) { cyl(c, 0.55, 0.55, 0.4, 0x111111, x, 0.55, z, { rx: PI / 2, seg: 16 }); cyl(c, 0.34, 0.34, 0.42, 0x3A3A44, x, 0.55, z, { rx: PI / 2, seg: 12, metal: 0.7 }); }
    for (const z of [-0.35, 0.35]) box(c, 0.06, 0.35, 0.5, 0x1A1A22, 2.62, 1.05, z, { r: 0.1 }); for (const z of [-0.95, 0.95]) box(c, 0.06, 0.15, 0.45, 0xDFF0FF, 2.62, 1.2, z, { glow: 2 });
    const r = group(); r.position.set(2.3, 1.5, 0); r.rotation.y = PI / 2; c.add(r); cyl(r, 0.28, 0.28, 0.05, 0x1A1A22, 0, 0, 0, { rx: PI / 2, seg: 20 }); for (let q = 0; q < 4; q++) { const s = new THREE.Shape(); s.moveTo(0, 0); s.absarc(0, 0, 0.2, q * PI / 2, (q + 1) * PI / 2, false); s.closePath(); shape3(r, s, 0.03, q % 2 ? 0xFFFFFF : 0x2F8AE8, 0, 0, 0.02); }
    plate(c, 'M5', -2.0, 1.0, 1.21, 0.8, 0.4, '#1A1A22', '#FFFFFF'); door(c, -0.2, 0.5, 1.21, 0.8, 1.0, 0x2A2A34); return { g, top: 3.4 }; };
  B.hen = () => { const g = group(); // a chicken house: a plump white hen with a red comb, sitting on a straw nest, wings as the porch roof
    lathe(g, [[0, 0], [2.8, 0], [2.9, 0.5], [2.4, 0.9], [0, 0.9]], 0xD8B060, 0, 0, 0, { seg: 32 }); sph(g, 2.3, 0xFFFFFF, 0, 2.4, -0.3, { s: [1, 0.9, 1.15], seg: 26 }); sph(g, 1.2, 0xFFFFFF, 0, 4.4, 1.0, { seg: 20 });
    for (let q = 0; q < 3; q++) sph(g, 0.3, 0xE8203A, 0, 5.5 + (q === 1 ? 0.15 : 0), 0.6 + q * 0.35, { seg: 10 }); cone(g, 0.25, 0.6, 0xFFB020, 0, 4.3, 2.4, { rx: PI / 2 }); sph(g, 0.22, 0xE8203A, 0, 3.85, 2.05, { s: [0.7, 1.2, 0.6], seg: 8 });
    for (const sd of [-1, 1]) { sph(g, 0.16, 0x1A1A22, sd * 0.55, 4.6, 1.95, { seg: 8 }); sph(g, 1.1, 0xF4F0E8, sd * 2.0, 2.4, -0.2, { s: [0.35, 0.8, 1.2], rz: sd * 0.2, seg: 14 }); } for (let q = 0; q < 4; q++) sph(g, 0.6, 0xF4F0E8, 0, 3.0 + q * 0.3, -2.6 - q * 0.15, { s: [0.4, 1, 0.6], rx: -0.5, seg: 10 });
    door(g, 0, 0.8, 2.15, 0.7, 1.1, 0xC88A3A, 0, -0.2); for (const [x, z] of [[-2.3, 1.8], [2.4, 1.7]]) sph(g, 0.3, 0xFFF4E0, x, 0.9, z, { s: [0.85, 1.15, 0.85], seg: 12 }); return { g, top: 6.2 }; };
  B.tower100c = () => tower(0x7ACFA0, 18, '100', crowns.heart(0xFF5A8A));
  B.burjMandarin = () => { const m = B.burj(); const g = m.g; sph(g, 2.0, 0xFF8A1E, 0, m.top + 1.6, 0, { s: [1, 0.88, 1], seg: 24 }); for (const sd of [-1, 1]) sph(g, 0.8, 0x3EA84A, sd * 0.7, m.top + 3.4, 0, { s: [1, 0.2, 0.45], rz: sd * 0.4, seg: 10 }); m.top += 4.2; return m; };
  B.catGrey = () => { const m = cat(0x8A8E9A, 0xF4F0EA, 1.1, 0x5A5E6A); door(m.g, 0, 0.1, 1.6, 0.65, 1.1, 0x5A3A28, 0, -0.3); for (const x of [-1.5, 1.5]) win(m.g, x, 2.4, 1.6, 0.4, 0.4); return m; };
  B.snowmanTables = () => { const g = group(); const m = B.snowmanHouse(); m.g.position.set(-0.8, 0, -0.6); m.g.scale.setScalar(0.85); g.add(m.g); // a snowman house in garlands, with café tables and chairs beside it
    bulbs(g, Array.from({ length: 30 }, (_, q) => { const a = q / 30 * 6.28 * 2, t = q / 30; return [-0.8 + Math.cos(a) * (2.0 - t * 0.8), 0.8 + t * 5.4, -0.6 + Math.sin(a) * (2.0 - t * 0.8)]; }), 0.1);
    chairTable(g, 1.8, 1.4, 0xFF8AB8); chairTable(g, 1.6, -1.6, 0x6FB6FF); for (const [x, z] of [[2.9, 0], [0.4, 2.6]]) { cyl(g, 0.04, 0.04, 2.2, 0x8A8E9A, x, 1.1, z); } bulbs(g, Array.from({ length: 10 }, (_, q) => { const t = q / 9; return [2.9 - t * 2.5, 2.1 - Math.sin(t * PI) * 0.4, t * 2.6]; }), 0.08); return { g, top: 8.2 }; };
  B.turkishMansion = () => { const g = group(); // a Turkish mansion (yalı): a white-and-cream wooden mansion with overhanging bay windows, a red tiled roof and a Turkish flag
    box(g, 4.4, 2.0, 3.0, 0xF4ECDC, 0, 1.0, -0.2); box(g, 4.8, 1.8, 3.4, 0xFFFFFF, 0, 2.9, 0); for (const x of [-1.3, 1.3]) { box(g, 1.2, 1.4, 0.5, 0xFFFFFF, x, 2.9, 1.9); win(g, x, 2.9, 2.16, 0.8, 0.9); }
    for (let q = 0; q < 14; q++) box(g, 0.06, 1.8, 0.04, 0xC8A880, -2.35 + q * 0.36, 2.9, 1.71); cone(g, 3.6, 1.6, 0xC8402A, 0, 4.6, 0, { seg: 4, ry: PI / 4, s: [1, 1, 0.75] }); for (const x of [-1.4, 0, 1.4]) win(g, x, 1.1, 1.31, 0.5, 0.8);
    door(g, 0, 0, 1.31, 0.8, 1.4, 0x8A3A2A); flag(g, 'tr', 2.0, 4.0, -0.4, 1.4, 0.95, 2.2); for (const x of [-2.6, 2.6]) cyl(g, 0.3, 0.3, 0.6, 0xC8402A, x, 0.3, 2.0); return { g, top: 6.6 }; };
  B.mandarinBig = () => { const m = wrap(B.mandarin(), 1.15); for (const [x, z] of [[-2.5, 2.2], [2.6, 2.0], [2.8, -1.8]]) { sph(m.g, 0.4, 0xFF8A1E, x, 0.4, z, { s: [1, 0.85, 1], seg: 12 }); sph(m.g, 0.15, 0x3EA84A, x + 0.1, 0.78, z, { s: [1, 0.3, 0.6], seg: 6 }); } return m; };
  B.cr7House = () => { const g = group(); // a football star's house in Portugal's colours: red walls, a green roof, a big number 7, a golden ball on a stand, the flag of Portugal
    box(g, 4.0, 3.0, 3.0, 0xD8263D, 0, 1.5, 0); tri(g, 4.6, 1.5, 3.4, 0x0A7A3A, 0, 3.0, 0); plate(g, '7', 0, 3.7, 1.72, 0.9, 0.8, '#0A7A3A', '#FFE900', 'bold 60px Inter'); door(g, 0, 0, 1.51, 0.8, 1.4, 0x0A7A3A); for (const x of [-1.2, 1.2]) win(g, x, 1.7, 1.51, 0.6, 0.6);
    flag(g, 'pt', 1.6, 3.4, -0.8, 1.8, 1.2, 2.6); const b = B.soccerBall(); b.g.scale.setScalar(0.22); b.g.position.set(-2.2, 0.8, 1.8); g.add(b.g); cyl(g, 0.3, 0.4, 0.8, 0xFFC83A, -2.2, 0.4, 1.8, gd); spin(b.g, 1.2);
    const cup = group(); cup.position.set(2.3, 0, 1.8); g.add(cup); cyl(cup, 0.3, 0.4, 0.3, 0xFFC83A, 0, 0.15, 0, gd); lathe(cup, [[0, 0.3], [0.12, 0.3], [0.4, 0.7], [0.45, 1.2], [0, 1.2]], 0xFFC83A, 0, 0, 0, gd); spin(cup, 0.9); return { g, top: 5.4 }; };
  B.lemon = () => { const g = group(); // a lemon house: a big yellow lemon lying on a leafy bed, a slice beside it, a door and round windows
    sph(g, 2.2, 0xFFE33A, 0, 2.2, 0, { s: [1.35, 0.95, 0.95], seg: 28, rough: 0.5 }); for (const sd of [-1, 1]) cone(g, 0.5, 0.7, 0xFFE33A, sd * 3.1, 2.2, 0, { rz: -sd * PI / 2, seg: 16 }); cyl(g, 0.08, 0.1, 0.5, 0x5A7A2A, 0, 4.3, 0);
    for (const sd of [-1, 1]) sph(g, 0.9, 0x3EA84A, sd * 0.6, 4.35, 0, { s: [1, 0.2, 0.45], rz: sd * 0.35, seg: 10 }); door(g, 0, 0.4, 2.02, 0.7, 1.15, 0x7AA82A, 0, -0.15); for (const x of [-1.6, 1.6]) win(g, x, 2.6, 1.7, 0.45, 0.45, x < 0 ? -0.5 : 0.5);
    const s = group(); s.position.set(2.4, 0.9, 2.0); s.rotation.x = -0.3; g.add(s); cyl(s, 0.8, 0.8, 0.2, 0xFFE33A, 0, 0, 0, { rx: PI / 2, seg: 24 }); cyl(s, 0.68, 0.68, 0.22, 0xFFF6B0, 0, 0, 0, { rx: PI / 2, seg: 24 }); for (let q = 0; q < 8; q++) box(s, 0.03, 0.66, 0.24, 0xFFFFFF, 0, 0, 0, { rz: q * PI / 8 });
    return { g, top: 4.8 }; };
  B.laughAgain = () => B.laughSmiley();
  B.kaabaAgain = () => B.kaaba();
  return B;
}
