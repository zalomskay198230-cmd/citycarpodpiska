// SERIES 3 HOUSES — the 30 orders left over from series 2, then the 20 earliest new ones.
// Same rules as models.js: front faces +z, base at y = 0, footprint about 5 x 5, each returns { g, top }.
export function makeModels3(THREE, K, B, live) {
  const { M, box, cyl, sph, cone, tor, cap, win, door, bulbs, plate, face, cottage, tower, crowns, group, shape3, heart, cat, spin, canvasTex } = K;
  const flag = B._flag, flagPanel = B._flagPanel, lathe = B._lathe, flagTower = B._flagTower, wrap = B._wrap, flap = B._flap;
  const pulse = (o, amp, speed, ph = 0) => live.pulse.push({ o, amp, speed, ph });
  const PI = Math.PI;

  // new flags: Kazakhstan, Yakutia (Sakha), Kyrgyzstan is already there
  B._FLAGS.kz = (c, w, h) => { c.fillStyle = '#00AFCA'; c.fillRect(0, 0, w, h); c.fillStyle = '#FEC50C';
    c.beginPath(); c.arc(w * 0.5, h * 0.42, h * 0.16, 0, 6.28); c.fill();
    for (let q = 0; q < 32; q++) { const a = q / 32 * 6.28; c.beginPath(); c.moveTo(w * 0.5 + Math.cos(a) * h * 0.19, h * 0.42 + Math.sin(a) * h * 0.19); c.lineTo(w * 0.5 + Math.cos(a + 0.1) * h * 0.27, h * 0.42 + Math.sin(a + 0.1) * h * 0.27); c.lineTo(w * 0.5 + Math.cos(a + 0.2) * h * 0.19, h * 0.42 + Math.sin(a + 0.2) * h * 0.19); c.fill(); }
    c.beginPath(); c.ellipse(w * 0.5, h * 0.72, w * 0.2, h * 0.06, 0, 0, 6.28); c.fill(); for (let y = 8; y < h; y += 20) c.fillRect(w * 0.05, y, w * 0.05, 12); };
  B._FLAGS.sakha = (c, w, h) => { const st = [['#1C9FE0', 0, 0.62], ['#FFFFFF', 0.62, 0.74], ['#E8112D', 0.74, 0.86], ['#2FA84F', 0.86, 1]]; st.forEach(([col, a, b]) => { c.fillStyle = col; c.fillRect(0, a * h, w, (b - a) * h + 1); });
    c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(w * 0.5, h * 0.31, h * 0.17, 0, 6.28); c.fill(); };

  // re-colour a finished model: materials are shared, so swapped ones are cloned
  function recolor(m, map) { const done = new Map(); m.g.traverse((o) => { if (!o.isMesh || !o.material.color) return; const hx = o.material.color.getHex(); if (!(hx in map)) return;
    let nm = done.get(o.material); if (!nm) { nm = o.material.clone(); nm.color.setHex(map[hx]); if (nm.emissive && nm.emissiveIntensity > 0 && nm.emissive.getHex() === hx) nm.emissive.setHex(map[hx]); done.set(o.material, nm); } o.material = nm; }); return m; }
  const star5 = (R = 1, r = 0.45) => { const s = new THREE.Shape(); for (let q = 0; q < 10; q++) { const a = PI / 2 + q * PI / 5, rr = q % 2 ? r : R; q ? s.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : s.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } s.closePath(); return s; };
  const centered = (geo) => { geo.computeBoundingBox(); const bb = geo.boundingBox; geo.translate(0, 0, -(bb.max.z + bb.min.z) / 2); return geo; };
  function starSolid(p, R, depth, c, x, y, z, o = {}) { const g = centered(new THREE.ExtrudeGeometry(star5(R, R * 0.48), { depth, bevelEnabled: true, bevelThickness: 0.18, bevelSize: 0.16, bevelSegments: 3 })); const m = new THREE.Mesh(g, M(c, o)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; p.add(m); return m; }
  const puffs = (p, pts, c, o = {}) => pts.forEach(([x, y, z, r]) => sph(p, r, c, x, y, z, { seg: 18, ...o }));

  // ======================= the queue from series 2 =======================
  // Stella from Winx: the fairy, in sunny gold and orange
  B.stella = () => { const m = recolor(B.fairy(), { 0xFFB8E6: 0xFFB347, 0xE6B8FF: 0xFFE27A, 0xFFD0EE: 0xFFCF8A, 0xC9A0FF: 0xFF7A2E, 0xBFE6FF: 0xFFF0A8, 0xFFC8F0: 0xFFD0A0, 0x9EE0A8: 0xBDE89A, 0xFF6FB0: 0xFFA040 });
    const sun = group(); sun.position.set(0, 9.6 * 1.22, -0.4); m.g.add(sun); sph(sun, 0.55, 0xFFD36E, 0, 0, 0, { glow: 1.4, seg: 16 }); for (let q = 0; q < 12; q++) { const a = q / 12 * 6.28; cone(sun, 0.16, 0.55, 0xFFC040, Math.cos(a) * 0.8, Math.sin(a) * 0.8, 0, { rz: a - PI / 2, glow: 1.2, seg: 8 }); } spin(sun, 0.8, 'z');
    m.top = 10.4 * 1.22; return m; };
  B.pawBlack = () => { const g = group(); // a black cat's paw: a soft pad with four toe beans
    sph(g, 2.2, 0x22242C, 0, 1.2, -0.2, { s: [1.05, 0.62, 1], seg: 28 }); sph(g, 1.25, 0xF29AB8, 0, 1.55, 1.15, { s: [1.1, 0.6, 0.55], seg: 20 });
    for (const [x, z, s] of [[-1.75, -0.2, 0.75], [-0.62, -1.0, 0.82], [0.62, -1.0, 0.82], [1.75, -0.2, 0.75]]) { sph(g, s, 0x22242C, x, 2.3, z, { seg: 18 }); sph(g, s * 0.55, 0xF29AB8, x, 2.3 + s * 0.35, z + s * 0.55, { s: [1, 0.8, 0.5], seg: 12 }); }
    door(g, 0, 0.05, 1.62, 0.7, 1.05, 0xF29AB8); win(g, -1.25, 1.2, 1.55, 0.38, 0.38, -0.5); win(g, 1.25, 1.2, 1.55, 0.38, 0.38, 0.5);
    return { g, top: 3.4 }; };
  B.choron = () => { const g = group(); const wd = 0xA0642E, dk = 0x6A3E1A; // a Yakut choron: a carved wooden goblet on three legs, and the flag of Yakutia
    for (let q = 0; q < 3; q++) { const a = q / 3 * 6.28 + PI / 2; cap(g, 0.32, 1.2, wd, Math.cos(a) * 1.1, 0.75, Math.sin(a) * 1.1, { rx: Math.sin(a) * 0.3, rz: -Math.cos(a) * 0.3 }); }
    lathe(g, [[0, 1.4], [1.0, 1.4], [1.9, 2.0], [2.3, 3.0], [2.25, 4.2], [2.45, 4.7], [2.2, 4.75], [0, 4.6]], wd, 0, 0, 0, { seg: 40 });
    for (const y of [2.15, 4.35]) tor(g, y > 3 ? 2.3 : 1.95, 0.08, 0xFFF3D6, 0, y, 0, { rx: PI / 2 }); for (let q = 0; q < 16; q++) { const a = q / 16 * 6.28; sph(g, 0.12, 0xFFF3D6, Math.cos(a) * 2.3, 3.6, Math.sin(a) * 2.3, { seg: 6 }); }
    tor(g, 2.38, 0.1, dk, 0, 4.72, 0, { rx: PI / 2 }); door(g, 0, 1.8, 2.12, 0.7, 1.1, dk, 0, -0.15); win(g, -1.3, 3.2, 1.75, 0.36, 0.42, -0.6); win(g, 1.3, 3.2, 1.75, 0.36, 0.42, 0.6);
    flag(g, 'sakha', 0.6, 4.6, -0.6, 1.8, 1.15, 3.0);
    return { g, top: 7.8 }; };
  B.cloudPink = (c = 0xFFD3E8, c2 = 0xFFE6F2) => { const g = group(); // a soft pink cloud house
    puffs(g, [[0, 1.6, 0, 1.7], [-1.5, 1.2, 0.2, 1.25], [1.5, 1.25, 0.1, 1.3], [-0.7, 2.6, -0.2, 1.2], [0.8, 2.5, -0.1, 1.15], [0, 0.8, 1.0, 1.1], [-1.9, 0.7, 0.9, 0.8], [1.9, 0.75, 0.8, 0.85]], c);
    puffs(g, [[0, 3.3, -0.3, 0.8], [-1.0, 1.9, 1.1, 0.6], [1.1, 1.9, 1.0, 0.6]], c2);
    door(g, 0, 0.1, 2.05, 0.65, 1.0, 0xE877A8); win(g, -1.2, 1.5, 1.55, 0.36, 0.36, -0.4); win(g, 1.2, 1.5, 1.55, 0.36, 0.36, 0.4); win(g, 0, 2.6, 1.45, 0.34, 0.34);
    heart(g, 0, 4.2, -0.2, 0.35, 0xFF6FA8, 0.25);
    return { g, top: 4.7 }; };
  B.wolf = () => { const g = group(); const gr = 0x8A94A6, lt = 0xD8DEE8; // a grey wolf sitting, a door in its chest
    sph(g, 1.8, gr, 0, 1.6, -0.3, { s: [1, 1.15, 1], seg: 24 }); sph(g, 1.1, lt, 0, 1.7, 1.0, { s: [1, 1.2, 0.6], seg: 18 });
    for (const sd of [-1, 1]) { cap(g, 0.38, 1.0, gr, sd * 0.85, 0.7, 1.1, {}); sph(g, 0.45, lt, sd * 0.85, 0.25, 1.4, { s: [1, 0.6, 1.2], seg: 10 }); }
    sph(g, 1.15, gr, 0, 3.9, 0.2, { seg: 24 }); sph(g, 0.6, lt, 0, 3.6, 1.15, { s: [1, 0.75, 1.2], seg: 14 }); sph(g, 0.17, 0x1A1A22, 0, 3.75, 1.85, { seg: 10 });
    for (const sd of [-1, 1]) { cone(g, 0.4, 0.95, gr, sd * 0.62, 5.0, 0.1, { rz: -sd * 0.25, seg: 8 }); cone(g, 0.22, 0.5, 0xF2B8C8, sd * 0.6, 4.95, 0.28, { rz: -sd * 0.25, seg: 8 }); sph(g, 0.14, 0x1A1A22, sd * 0.42, 4.15, 1.12, { seg: 10 }); sph(g, 0.05, 0xFFFFFF, sd * 0.42 + 0.04, 4.2, 1.24, { seg: 6 }); }
    cap(g, 0.45, 1.9, gr, 1.6, 0.55, -1.2, { rz: 1.2, ry: 0.5 }); sph(g, 0.4, lt, 2.5, 0.25, -1.6, { seg: 10 });
    door(g, 0, 0.1, 1.55, 0.6, 1.05, 0x5A6274); win(g, 0, 2.05, 1.58, 0.3, 0.3);
    return { g, top: 5.6 }; };
  B.pizza = () => { const g = group(); // a pizza slice standing on its crust, cheese dripping, pepperoni windows
    const s = new THREE.Shape(); s.moveTo(-2.3, 0); s.lineTo(2.3, 0); s.lineTo(0, 5.2); s.closePath();
    shape3(g, s, 1.4, 0xFFD27A, 0, 0.55, -0.7, { bevel: 0.12 }); box(g, 5.0, 0.7, 1.7, 0xD8933A, 0, 0.35, 0, { r: 0.3 });
    for (const [x, y] of [[-0.9, 1.6], [0.9, 1.9], [0.1, 3.4], [-0.3, 2.4]]) cyl(g, 0.38, 0.38, 0.08, 0xC8343A, x, y, 0.85, { rx: PI / 2 });
    for (const [x, h] of [[-1.6, 0.5], [-0.3, 0.7], [1.3, 0.45]]) cap(g, 0.12, h, 0xFFE38A, x, 0.75 - h * 0.3, 0.8);
    door(g, 0.95, 0.7, 0.78, 0.55, 0.85, 0x8A5A34); win(g, -0.9, 1.6, 0.88, 0.3, 0.3); win(g, 0.1, 3.4, 0.9, 0.3, 0.3);
    return { g, top: 6.0 }; };
  B.iceCream = (scoops = [0xFFB8D8, 0xFFF3D6, 0x8A5A34], c = 0xE8B064) => { const g = group(); // a waffle cone with scoops
    const cn = cone(g, 1.6, 3.6, c, 0, 1.8, 0, { rx: PI, seg: 24 }); for (let q = 0; q < 6; q++) tor(g, 0.25 + q * 0.24, 0.04, 0xC8904A, 0, 0.55 + q * 0.5, 0, { rx: PI / 2 });
    scoops.forEach((sc, q) => { sph(g, 1.55 - q * 0.2, sc, (q - 1) * 0.25, 3.8 + q * 1.15, 0, { seg: 22 }); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28; sph(g, 0.3, sc, Math.cos(a) * (1.4 - q * 0.2) + (q - 1) * 0.25, 3.25 + q * 1.15, Math.sin(a) * (1.4 - q * 0.2), { seg: 8 }); } });
    sph(g, 0.3, 0xD8263D, 0, 7.4, 0, { seg: 12 }); cyl(g, 0.03, 0.03, 0.5, 0x3E8A5E, 0.1, 7.75, 0, { rz: 0.3 });
    door(g, 0, 0.0, 0.62, 0.45, 0.7, 0x8A5A34, 0, -0.42); win(g, 0, 2.0, 1.0, 0.36, 0.36); win(g, -0.9, 3.9, 1.25, 0.32, 0.32, -0.5); win(g, 0.9, 4.0, 1.25, 0.32, 0.32, 0.5);
    for (let q = 0; q < 14; q++) { const a = q * 2.3, y = 4.3 + (q % 4) * 0.5; box(g, 0.22, 0.06, 0.06, [0xFF5A6E, 0x7CE38B, 0x6FB6FF, 0xFFD36E][q % 4], Math.cos(a) * 1.3, y, Math.sin(a) * 1.3, { ry: a }); }
    return { g, top: 7.9 }; };
  B.iceCream2 = () => B.iceCream([0x9AE8C8, 0x6A3E1A, 0xFFE27A], 0xD8A050);
  B.tulip = () => { const g = group(); // a red tulip: a green stem with two leaves, a cup of petals with windows
    cyl(g, 0.35, 0.45, 3.0, 0x3E9A4E, 0, 1.5, 0);
    for (const sd of [-1, 1]) { const l = sph(g, 1.0, 0x4EB05E, sd * 0.9, 1.4, 0.2, { s: [0.45, 1.6, 0.2], rz: -sd * 0.5 }); }
    for (let q = 0; q < 6; q++) { const a = q / 6 * 6.28; const pt = sph(g, 1.5, q % 2 ? 0xE83A4A : 0xFF5A6E, Math.cos(a) * 0.75, 4.4, Math.sin(a) * 0.75, { s: [0.75, 1.35, 0.55], seg: 20 }); pt.rotation.y = -a + PI / 2; pt.rotation.x = 0.1; }
    sph(g, 1.45, 0xF2485A, 0, 4.2, 0, { seg: 24 });
    door(g, 0, 3.15, 1.38, 0.55, 0.8, 0xFFD36E); win(g, -0.85, 4.5, 1.2, 0.3, 0.3, -0.5); win(g, 0.85, 4.5, 1.2, 0.3, 0.3, 0.5);
    cyl(g, 1.6, 1.8, 0.3, 0x8A5A34, 0, 0.15, 0); for (let q = 0; q < 8; q++) { const a = q / 8 * 6.28; sph(g, 0.16, [0xFFD36E, 0xFFFFFF][q % 2], Math.cos(a) * 1.4, 0.4, Math.sin(a) * 1.4, { seg: 8 }); }
    return { g, top: 6.6 }; };
  B.volleyball = () => { const g = group(); const r = 2.3; // a volleyball: white, yellow and blue panels
    sph(g, r, 0xFFFFFF, 0, r, 0, { seg: 32 });
    for (let q = 0; q < 9; q++) { if (q % 3 === 2) continue; const m = new THREE.Mesh(new THREE.SphereGeometry(r * 1.01, 32, 20, q / 9 * PI * 2, PI * 2 / 9), M(q % 3 ? 0x2F5AC8 : 0xFFD23A)); m.position.y = r; m.rotation.set(0.35, 0, 0.5); m.castShadow = true; g.add(m); }
    win(g, -1.0, 2.9, 1.95, 0.42, 0.42, -0.45); win(g, 1.0, 2.9, 1.95, 0.42, 0.42, 0.45); door(g, 0, 0.05, 2.05, 0.75, 1.15, 0x2A2E40);
    return { g, top: 4.8 }; };
  function castle(wall, roofA, roofB, s = 1) { const g = group(); const c = group(); c.scale.setScalar(s); g.add(c); // a fairy-tale castle: a keep, four round towers, flags
    box(c, 3.4, 3.0, 2.8, wall, 0, 1.5, 0); for (let q = 0; q < 6; q++) box(c, 0.42, 0.42, 0.42, wall, -1.4 + q * 0.56, 3.2, 1.2);
    box(c, 1.6, 2.2, 1.6, wall, 0, 4.0, -0.3); cone(c, 1.3, 2.0, roofA, 0, 6.1, -0.3, { seg: 4, ry: PI / 4 });
    for (const [x, z] of [[-1.9, 1.4], [1.9, 1.4], [-1.9, -1.4], [1.9, -1.4]]) { cyl(c, 0.62, 0.66, 4.4, wall, x, 2.2, z, { seg: 16 }); cone(c, 0.85, 1.7, z > 0 ? roofB : roofA, x, 5.25, z, { seg: 16 }); win(c, x, 3.0, z + 0.64, 0.3, 0.45); }
    for (const x of [-1.9, 1.9]) { cyl(c, 0.03, 0.03, 0.9, 0xFFFFFF, x, 6.5, 1.4); box(c, 0.5, 0.3, 0.03, 0xFF5A8A, x + 0.26, 6.75, 1.4); }
    door(c, 0, 0, 1.42, 1.0, 1.5, 0x8A5A34); win(c, -0.95, 1.9, 1.41, 0.4, 0.5); win(c, 0.95, 1.9, 1.41, 0.4, 0.5); win(c, 0, 4.2, 0.51, 0.4, 0.5);
    bulbs(c, Array.from({ length: 12 }, (_, q) => [-1.6 + q * 0.29, 3.0, 1.45]), 0.07);
    return { g, top: 7.4 * s }; }
  B.castlePink = () => castle(0xFFE6F0, 0xB86AD8, 0xFF7AA8, 1.0);
  B.castleBig = () => castle(0xF4F0E8, 0x2F5AA8, 0x4A8AE8, 1.32);
  B.tower10000kg = () => flagTower(0xF2C230, 34, '10000', 'kg');
  B.prettyPink = () => { const m = cottage(0xFFE0EC, 0xF29AC0, { flowers: 0xFFFFFF, door: 0xE877A8 }); heart(m.g, 0, 3.75, 1.78, 0.25, 0xFF6FA8, 0.15); return m; };
  B.mosque = (dome = 0x3AA0E8, wall = 0xF8F4EC, n = 2, gold = 0xFFD36E) => { const g = group(); // a mosque: a white hall, a big dome with a crescent, minarets
    box(g, 4.0, 2.4, 3.2, wall, 0, 1.2, 0); for (let q = 0; q < 5; q++) { const x = -1.6 + q * 0.8; win(g, x, 1.3, 1.61, 0.36, 0.7); }
    cyl(g, 1.45, 1.5, 0.5, wall, 0, 2.65, 0); sph(g, 1.45, dome, 0, 2.9, 0, { half: true, seg: 28, rough: 0.4 }); sph(g, 0.5, dome, 0, 4.3, 0, { s: [0.4, 1, 0.4], seg: 10 });
    const cr = group(); cr.position.set(0, 4.95, 0); g.add(cr); tor(cr, 0.28, 0.06, gold, 0, 0, 0, { arc: PI * 1.4, rz: -0.9, metal: 0.6 });
    const xs = n === 4 ? [[-2.2, 1.7], [2.2, 1.7], [-2.2, -1.7], [2.2, -1.7]] : [[-2.3, 0.9], [2.3, 0.9]];
    for (const [x, z] of xs) { cyl(g, 0.28, 0.32, 5.6, wall, x, 2.8, z, { seg: 12 }); tor(g, 0.38, 0.08, gold, x, 4.2, z, { rx: PI / 2 }); cone(g, 0.36, 1.2, dome, x, 6.2, z, { seg: 12 }); sph(g, 0.08, gold, x, 6.9, z, { seg: 6 }); }
    const ds = new THREE.Shape(); ds.moveTo(-0.5, 0); ds.lineTo(0.5, 0); ds.lineTo(0.5, 1.1); ds.absarc(0, 1.1, 0.5, 0, PI, false); ds.closePath(); shape3(g, ds, 0.1, 0x2E8A6E, 0, 0, 1.6);
    bulbs(g, Array.from({ length: 13 }, (_, q) => [-1.95 + q * 0.325, 2.45, 1.65]), 0.07);
    return { g, top: 7.2 }; };
  B.mosqueGreen = () => B.mosque(0x2FA86A, 0xF8F4EC, 2);
  B.mosqueBlue = () => B.mosque(0x2F5AC8, 0xF4F6FA, 2);
  B.mosqueGold = () => B.mosque(0xFFC83A, 0xFFFFFF, 4);
  B.mosqueTeal = () => B.mosque(0x2FB8B0, 0xFFF8EE, 4);
  B.gummies = () => { const g = group(); const jel = (c) => ({ transparent: 0.82, rough: 0.15, glow: 0.12 }); // a gummy bear house, and its little gummy friends
    const bear = (p, c, s, x, z, ry) => { const b = group(); b.position.set(x, 0, z); b.scale.setScalar(s); b.rotation.y = ry; p.add(b); const o = jel(c);
      sph(b, 1.2, c, 0, 1.4, 0, { s: [1, 1.15, 0.85], ...o }); sph(b, 0.85, c, 0, 2.95, 0, o); for (const sd of [-1, 1]) { sph(b, 0.33, c, sd * 0.62, 3.6, 0, o); sph(b, 0.42, c, sd * 1.0, 1.7, 0.2, o); sph(b, 0.48, c, sd * 0.6, 0.35, 0.25, o); } sph(b, 0.32, c, 0, 2.75, 0.72, { ...o, s: [1, 0.8, 0.7] }); return b; };
    const big = bear(g, 0xFF4A5A, 1.4, 0, -0.2, 0); door(big, 0, 0.62, 0.98, 0.5, 0.75, 0xFFD36E); win(big, -0.4, 1.6, 0.98, 0.26, 0.26); win(big, 0.4, 1.6, 0.98, 0.26, 0.26);
    face(big, 0, 3.1, 0.82, 0.55);
    bear(g, 0x5AD86A, 0.45, -1.9, 1.7, 0.4); bear(g, 0xFFD23A, 0.45, 1.9, 1.7, -0.4); bear(g, 0xFF8A2E, 0.4, -2.0, -1.4, 0.8); bear(g, 0xB86AD8, 0.4, 2.0, -1.4, -0.8);
    return { g, top: 6.4 }; };
  B.nyCloud = () => { const m = B.cloudPink(0xF4F8FF, 0xFFFFFF); const g = m.g; // a New Year cloud: snow-white, a little fir, gifts, garlands
    const f = group(); f.position.set(0, 3.9, -0.3); g.add(f); cone(f, 0.75, 1.3, 0x3E8A5E, 0, 0.6, 0, { seg: 9 }); cone(f, 0.55, 1.0, 0x3E8A5E, 0, 1.25, 0, { seg: 9 }); sph(f, 0.16, 0xFFD36E, 0, 1.85, 0, { glow: 2, seg: 8 });
    bulbs(g, Array.from({ length: 20 }, (_, q) => { const a = q / 20 * 6.28; return [Math.cos(a) * 1.9, 1.9 + Math.sin(q * 1.3) * 0.15, Math.sin(a) * 1.5 + 0.2]; }), 0.1);
    for (const [x, z, c] of [[-1.9, 1.9, 0xD8263D], [1.9, 1.9, 0x3E9A4E], [2.2, 1.0, 0x2F5AC8]]) { box(g, 0.6, 0.55, 0.6, c, x, 0.28, z); box(g, 0.62, 0.1, 0.14, 0xFFD36E, x, 0.58, z); }
    g.children.filter((o) => o.isMesh && o.geometry.type === 'ExtrudeGeometry').forEach((o) => { o.visible = false; });
    m.top = 6.0; return m; };
  B.goldToilet = () => { const g = group(); const gd = { metal: 0.85, rough: 0.25 }; // a giant golden toilet
    lathe(g, [[0, 0], [1.0, 0], [0.9, 0.6], [0.95, 1.2], [1.8, 2.0], [2.1, 2.7], [0, 2.75]], 0xFFC83A, 0, 0, 0.6, { seg: 36, ...gd });
    tor(g, 1.75, 0.22, 0xFFD86A, 0, 2.8, 0.6, { rx: PI / 2, ...gd }); box(g, 3.4, 3.4, 1.4, 0xFFC83A, 0, 3.9, -1.6, { r: 0.3, ...gd }); box(g, 3.6, 0.3, 1.6, 0xFFD86A, 0, 5.7, -1.6, { r: 0.1, ...gd });
    const lid = group(); lid.position.set(0, 2.9, -0.95); lid.rotation.x = -1.35; g.add(lid); cyl(lid, 1.85, 1.85, 0.16, 0xFFD86A, 0, 0, 1.75, { s: [1, 1, 1.1], ...gd });
    cyl(g, 0.12, 0.12, 0.6, 0xFFF3B0, 1.4, 5.0, -0.85, { rz: PI / 2, ...gd });
    win(g, -0.9, 4.2, -0.88, 0.45, 0.45); win(g, 0.6, 4.2, -0.88, 0.45, 0.45); door(g, 0, 0.0, 1.62, 0.7, 1.0, 0x8A5A34, 0, -0.1); win(g, -1.3, 1.6, 1.85, 0.3, 0.3, -0.6); win(g, 1.3, 1.6, 1.85, 0.3, 0.3, 0.6);
    return { g, top: 6.2 }; };
  B.tower50black = () => tower(0x2A2C36, 20, '50', crowns.star(0xFFD36E));
  B.tower1m = () => tower(0x7AD86A, 44, '1000000', crowns.star(0xFFD36E));
  B.tower1mBlue = () => tower(0x3A8AE8, 46, '1 000 000', crowns.heart(0xFF5A8A));
  B.tower11000 = () => tower(0xFFB0D0, 34, '11000', crowns.heart(0xFFFFFF));
  B.backpack = () => { const g = group(); const c = 0xFF7A3A; // a school backpack: a rounded bag, a front pocket, straps, zips
    box(g, 3.8, 4.6, 2.4, c, 0, 2.3, -0.2, { r: 0.9 }); box(g, 2.8, 2.0, 0.8, 0xFFB03A, 0, 1.5, 1.2, { r: 0.4 }); box(g, 2.6, 0.08, 0.1, 0x2A2E40, 0, 2.45, 1.62);
    sph(g, 0.12, 0xC9CED8, 1.1, 2.45, 1.66, { metal: 0.6, seg: 8 }); tor(g, 1.0, 0.14, 0x2A2E40, 0, 4.6, -0.2, { arc: PI }); for (const sd of [-1, 1]) { box(g, 0.45, 4.0, 0.2, 0x2A2E40, sd * 1.1, 2.4, -1.45); box(g, 0.9, 2.6, 0.5, 0x6FB6FF, sd * 2.0, 1.6, 0.0, { r: 0.2 }); }
    door(g, 0, 0.5, 1.62, 0.6, 0.9, 0x8A3A1A); win(g, -1.0, 3.6, 1.0, 0.4, 0.4); win(g, 1.0, 3.6, 1.0, 0.4, 0.4); heart(g, 0.9, 1.4, 1.65, 0.22, 0xFF5A8A, 0.1);
    return { g, top: 5.6 }; };
  B.rainbow2 = () => { const m = B.rainbowHouse(); const s = group(); s.position.set(1.9, 5.2, -0.6); m.g.add(s); sph(s, 0.7, 0xFFD36E, 0, 0, 0, { glow: 1.0, seg: 16 }); face(s, 0, 0, 0.62, 0.45); return m; };
  B.burj = () => { const g = group(); const gl = { metal: 0.6, rough: 0.25 }; // Burj Khalifa: stepped silver wings round a spire
    const steps = [[2.3, 0, 14], [1.9, 14, 12], [1.5, 26, 10], [1.1, 36, 8], [0.75, 44, 5]];
    for (const [r, y0, h] of steps) { for (let q = 0; q < 3; q++) { const a = q / 3 * 6.28 + PI / 2; const m = box(g, r * 0.9, h, r * 1.3, 0xC9D4E4, Math.cos(a) * r * 0.55, y0 + h / 2, Math.sin(a) * r * 0.55, { ry: -a, ...gl }); } cyl(g, r * 0.7, r * 0.75, h, 0xDDE6F2, 0, y0 + h / 2, 0, { seg: 12, ...gl }); }
    cyl(g, 0.12, 0.35, 8, 0xE8EEF6, 0, 53, 0, { ...gl }); sph(g, 0.16, 0xFF3030, 0, 57.2, 0, { glow: 3, seg: 8 });
    const lit = new THREE.MeshStandardMaterial({ color: 0xFFE3A0, emissive: 0xFFC860, emissiveIntensity: 1.2 }); for (let y = 1.5; y < 47; y += 1.6) { const w = y < 14 ? 1.2 : y < 26 ? 1.0 : y < 36 ? 0.8 : 0.5; const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.35, 0.05), lit); m.position.set(0, y, (y < 14 ? 1.68 : y < 26 ? 1.38 : y < 36 ? 1.1 : 0.8) + 0.05); g.add(m); }
    door(g, 0, 0, 1.74, 0.9, 1.4, 0x2A2E40);
    return { g, top: 57.5 }; };
  B.watermelon = () => { const g = group(); // Arbuzinka: a half watermelon on its rind, bright red flesh to the front, black seeds
    const h = group(); h.position.set(0, 2.5, 0.1); h.rotation.x = -PI / 2; g.add(h); sph(h, 2.5, 0x2E8A3E, 0, 0, 0, { half: true, seg: 32 });
    const st = M(0x6AD86A); for (let q = 0; q < 10; q++) { const m = new THREE.Mesh(new THREE.SphereGeometry(2.53, 32, 16, q / 10 * PI * 2, 0.22, 0, PI / 2), st); h.add(m); }
    cyl(g, 2.3, 2.3, 0.1, 0xFF3A5A, 0, 2.5, 0.12, { rx: PI / 2, seg: 40, glow: 0.12 }); const rim = tor(g, 2.4, 0.1, 0xFFF3D6, 0, 2.5, 0.1, {});
    for (let q = 0; q < 14; q++) { const a = q * 2.4, r = 0.7 + (q % 4) * 0.38; sph(g, 0.1, 0x1A1A22, Math.cos(a) * r, 2.5 + Math.sin(a) * r, 0.2, { s: [0.7, 1.2, 0.5], seg: 6 }); }
    door(g, 0, 0.25, 0.18, 0.75, 1.15, 0x2E8A3E); win(g, -1.1, 3.2, 0.19, 0.4, 0.4); win(g, 1.1, 3.2, 0.19, 0.4, 0.4); 
    return { g, top: 5.0 }; };
  B.donut = () => { const g = group(); // a pink-glazed donut standing on a plate, sprinkles all over
    cyl(g, 2.2, 2.3, 0.3, 0xFFFFFF, 0, 0.15, 0); const d = group(); d.position.y = 2.65; g.add(d);
    tor(d, 1.55, 0.95, 0xE8B064, 0, 0, 0, {}); const gl = tor(d, 1.55, 0.97, 0xFF8AC8, 0, 0, 0.12, { arc: PI * 2 }); gl.scale.z = 0.75;
    for (let q = 0; q < 34; q++) { const a = q / 34 * 6.28 + q * 0.4, r = 1.55 + Math.sin(q * 2.1) * 0.55; box(d, 0.22, 0.06, 0.06, [0xFFFFFF, 0x6FB6FF, 0xFFD36E, 0x7CE38B][q % 4], Math.cos(a) * r, Math.sin(a) * r, 0.92, { rz: q }); }
    door(g, 0, 0.3, 0.2, 0.55, 0.75, 0x8A5A34); win(d, -1.55, 0.6, 0.95, 0.32, 0.32); win(d, 1.55, 0.6, 0.95, 0.32, 0.32); win(d, 0, 1.6, 0.95, 0.32, 0.32);
    return { g, top: 5.3 }; };
  // ======================= new orders =======================
  B.towerCute = () => { const g = group(); // a little round storybook tower with a pointed roof and a balcony
    cyl(g, 1.6, 1.8, 6.0, 0xFFF1E6, 0, 3.0, 0, { seg: 24 }); cone(g, 2.1, 2.8, 0xB86AD8, 0, 7.4, 0, { seg: 24 }); sph(g, 0.2, 0xFFD36E, 0, 8.9, 0, { glow: 1.5, seg: 8 });
    cyl(g, 2.0, 2.0, 0.15, 0xFFFFFF, 0, 4.2, 0); for (let q = 0; q < 16; q++) { const a = q / 16 * 6.28; if (Math.sin(a) > 0.55) continue; cyl(g, 0.04, 0.04, 0.55, 0xFFFFFF, Math.cos(a) * 1.92, 4.5, Math.sin(a) * 1.92); } tor(g, 1.92, 0.05, 0xFFFFFF, 0, 4.78, 0, { rx: PI / 2 });
    for (const [y, a] of [[2.2, 0.5], [3.3, -0.6], [5.5, 0.2], [5.4, 1.4]]) win(g, Math.sin(a) * 1.66, y, Math.cos(a) * 1.66, 0.4, 0.55, a);
    door(g, 0, 0, 1.76, 0.8, 1.35, 0x8A5A34); bulbs(g, Array.from({ length: 18 }, (_, q) => { const a = q / 18 * 6.28; return [Math.cos(a) * 2.05, 6.05, Math.sin(a) * 2.05]; }), 0.08);
    for (let q = 0; q < 6; q++) sph(g, 0.16, [0xFF5A8A, 0xFFD36E][q % 2], -1.5 + q * 0.6, 0.18, 2.0, { seg: 8 });
    return { g, top: 9.2 }; };
  B.amanitaWhite = () => { const g = group(); // a white fly agaric: a tall stem with a frilly ring, a white cap with pearly warts
    cyl(g, 1.0, 1.35, 3.4, 0xFFF8EE, 0, 1.7, 0, { seg: 24 }); const sk = cyl(g, 1.5, 1.05, 0.5, 0xFFFFFF, 0, 3.0, 0, { seg: 24 });
    sph(g, 2.6, 0xFAFAFF, 0, 3.4, 0, { half: true, seg: 32, s: [1, 0.72, 1] }); cyl(g, 2.6, 2.6, 0.1, 0xEDE6F2, 0, 3.42, 0, { seg: 32 });
    for (let q = 0; q < 16; q++) { const u = q * 2.4, v = 0.25 + (q % 5) * 0.25; sph(g, 0.22, 0xE6E0F4, Math.sin(v) * Math.cos(u) * 2.6, 3.4 + Math.cos(v) * 1.87, Math.sin(v) * Math.sin(u) * 2.6, { seg: 8, glow: 0.2 }); }
    door(g, 0, 0, 1.3, 0.7, 1.15, 0x8A5A34); win(g, -0.75, 2.0, 1.1, 0.34, 0.34, -0.6); win(g, 0.75, 2.0, 1.1, 0.34, 0.34, 0.6);
    for (let q = 0; q < 5; q++) { const a = q * 1.3 + 0.4; sph(g, 0.3, 0xFFFFFF, Math.cos(a) * 2.2, 0.15, Math.sin(a) * 2.0, { half: true, seg: 10 }); }
    return { g, top: 5.4 }; };
  B.prettyLilac = () => { const m = cottage(0xE8DCFF, 0x8A6FD8, { flowers: 0xFF8AD8 }); for (let q = 0; q < 9; q++) box(m.g, 0.08, 0.5, 0.08, 0xFFFFFF, -2.0 + q * 0.5, 0.25, 2.2); box(m.g, 4.1, 0.07, 0.07, 0xFFFFFF, 0, 0.42, 2.2); return m; };
  B.starHouse = () => { const g = group(); // a golden star standing on a cloud
    puffs(g, [[0, 0.4, 0, 1.0], [-1.2, 0.35, 0.2, 0.8], [1.2, 0.35, 0.1, 0.85], [0, 0.3, 1.0, 0.7]], 0xFFFFFF);
    starSolid(g, 2.6, 1.2, 0xFFD23A, 0, 3.4, 0, { glow: 0.25, rough: 0.4 }); face(g, 0, 3.6, 0.85, 0.8);
    door(g, 0, 1.05, 0.82, 0.5, 0.8, 0xE8A020); win(g, -1.45, 3.9, 0.82, 0.3, 0.3); win(g, 1.45, 3.9, 0.82, 0.3, 0.3);
    bulbs(g, Array.from({ length: 10 }, (_, q) => { const a = PI / 2 + q * PI / 5, rr = q % 2 ? 1.35 : 2.85; return [Math.cos(a) * rr, 3.4 + Math.sin(a) * rr, 0.85]; }), 0.1);
    return { g, top: 6.3 }; };
  B.starSanta = () => { const m = B.starHouse(); const g = m.g; // the star in a Santa hat
    const h = group(); h.position.set(0.25, 5.4, 0); h.rotation.z = -0.35; g.add(h); cone(h, 1.05, 2.2, 0xD8263D, 0, 1.0, 0, { seg: 20 }); tor(h, 1.0, 0.3, 0xFFFFFF, 0, 0, 0, { rx: PI / 2 }); sph(h, 0.38, 0xFFFFFF, 0, 2.2, 0, { seg: 12 });
    m.top = 8.0; return m; };
  B.tvTashkent = () => { const g = group(); const st = 0xC9D0DC, bl = 0x3A8AE8; // the Tashkent TV tower: three splayed legs, a slim mast, the pod, a spire, the flag of Uzbekistan
    for (let q = 0; q < 3; q++) { const a = q / 3 * 6.28 + PI / 2; const l = cyl(g, 0.2, 0.32, 9, st, Math.cos(a) * 1.3, 4.3, Math.sin(a) * 1.3, { seg: 8 }); l.rotation.set(Math.sin(a) * 0.28, 0, -Math.cos(a) * 0.28); }
    cyl(g, 0.38, 0.55, 30, st, 0, 15, 0, { seg: 12 }); for (let y = 2; y < 29; y += 2.4) tor(g, 0.5, 0.05, 0xFF5A3A, 0, y, 0, { rx: PI / 2 });
    lathe(g, [[0, 19], [1.6, 19.6], [2.0, 20.6], [1.7, 21.8], [0, 22.2]], bl, 0, 0, 0, { seg: 28, rough: 0.3, metal: 0.3 }); windowsLine(g, 20.6, 1.98, 18);
    cyl(g, 1.3, 1.1, 0.8, st, 0, 25.5, 0, { seg: 20 }); cyl(g, 0.06, 0.2, 7, 0xE8EEF6, 0, 33, 0); sph(g, 0.16, 0xFF3030, 0, 36.6, 0, { glow: 3, seg: 8 });
    flag(g, 'uz', 0.4, 26, 0.0, 2.4, 1.55, 3.4); door(g, 0, 0, 0.6, 0.6, 0.9, 0x2A2E40);
    return { g, top: 37 }; };
  function windowsLine(p, y, r, n) { const lit = new THREE.MeshStandardMaterial({ color: 0xFFE3A0, emissive: 0xFFC860, emissiveIntensity: 1.6 }); for (let q = 0; q < n; q++) { const a = q / n * 6.28; const m = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.4, 0.06), lit); m.position.set(Math.cos(a) * r, y, Math.sin(a) * r); m.rotation.y = -a + PI / 2; p.add(m); } }
  B.baiterek = () => { const g = group(); // Baiterek: a white trunk of ribs holding a golden egg, and the flag of Kazakhstan
    cyl(g, 1.6, 1.9, 0.5, 0xF4F6FA, 0, 0.25, 0); cyl(g, 0.6, 0.6, 17, 0xF4F6FA, 0, 9, 0, { seg: 16 });
    for (let q = 0; q < 12; q++) { const a = q / 12 * 6.28; const pts = []; for (let k = 0; k <= 20; k++) { const t = k / 20, rr = 0.75 + 0.9 * Math.sin(t * PI) * (t > 0.7 ? 1.4 : 1) + (t > 0.85 ? (t - 0.85) * 6 : 0); pts.push(new THREE.Vector3(Math.cos(a) * rr, 0.5 + t * 17.5, Math.sin(a) * rr)); }
      const tb = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, 0.09, 6), M(0xFFFFFF)); tb.castShadow = true; g.add(tb); }
    sph(g, 2.0, 0xFFC83A, 0, 19.6, 0, { s: [1, 1.12, 1], seg: 28, metal: 0.6, rough: 0.2, glow: 0.25 }); windowsLine(g, 19.6, 2.0, 16);
    cyl(g, 0.04, 0.04, 2.2, 0xC9CED8, 0, 22.6, 0); flag(g, 'kz', 0, 21.8, 0, 2.2, 1.3, 2.6).visible = true;
    door(g, 0, 0.5, 1.6, 0.8, 1.2, 0x2A2E40);
    return { g, top: 25.6 }; };
  B.bow = () => { const g = group(); // a big pink bow with ribbon tails, the knot is the front door
    for (const sd of [-1, 1]) { sph(g, 1.25, 0xFF7AB0, sd * 1.45, 3.2, 0, { s: [1.35, 1.0, 0.7], rz: sd * 0.3, seg: 24 }); sph(g, 0.6, 0xE8478A, sd * 1.05, 3.05, 0.55, { s: [1.2, 0.8, 0.3], rz: sd * 0.3, seg: 14 }); box(g, 0.8, 2.6, 0.35, 0xFF5A9A, sd * 0.8, 1.2, 0.1, { rz: sd * 0.35, r: 0.15 }); }
    sph(g, 0.95, 0xFF5A9A, 0, 3.0, 0.1, { s: [1, 1.05, 0.8], seg: 20 }); for (let q = 0; q < 6; q++) sph(g, 0.1, 0xFFFFFF, -1.8 + q * 0.72, 3.0 + Math.sin(q) * 0.6, 0.62, { seg: 6, glow: 0.4 });
    door(g, 0, 2.3, 0.82, 0.55, 0.85, 0xFFFFFF); win(g, -1.8, 3.2, 0.55, 0.36, 0.36); win(g, 1.8, 3.2, 0.55, 0.36, 0.36);
    box(g, 1.2, 0.3, 1.2, 0xFFFFFF, 0, 0.15, 0.2);
    return { g, top: 4.8 }; };
  B.mansion99 = () => { const g = group(); // a mansion of 99 rooms: three wings, many lit windows, a number on the pediment
    box(g, 4.6, 5.0, 3.4, 0xF4E6D4, 0, 2.5, -0.2); for (const sd of [-1, 1]) box(g, 1.2, 6.2, 3.6, 0xEAD8C2, sd * 2.0, 3.1, -0.2);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) win(g, -1.2 + c * 0.8, 0.9 + r * 1.15, 1.51, 0.38, 0.6);
    for (const sd of [-1, 1]) for (let r = 0; r < 5; r++) win(g, sd * 2.0, 0.9 + r * 1.15, 1.61, 0.4, 0.6);
    const s = new THREE.Shape(); s.moveTo(-2.4, 0); s.lineTo(2.4, 0); s.lineTo(0, 1.4); s.closePath(); shape3(g, s, 3.6, 0x8A4A3A, 0, 5.0, -2.0); plate(g, '99', 0, 5.5, 1.62, 1.0, 0.6, '#FFF3D6', '#8A4A3A');
    for (const sd of [-1, 1]) cone(g, 1.0, 1.4, 0x8A4A3A, sd * 2.0, 6.9, -0.2, { seg: 4, ry: PI / 4 }); door(g, 0, 0, 1.52, 0.9, 1.0, 0x6A3E1A);
    return { g, top: 7.6 }; };
  B.bed = () => { const g = group(); // a giant bed: a wooden frame, a fat mattress, pillows, a patchwork blanket; windows in the headboard
    box(g, 3.4, 4.2, 0.5, 0x9A6A3A, 0, 2.1, -2.0, { r: 0.2 }); box(g, 3.4, 1.4, 0.4, 0x9A6A3A, 0, 0.7, 2.2, { r: 0.15 });
    box(g, 3.2, 1.0, 4.2, 0xFFFFFF, 0, 1.0, 0.05, { r: 0.3 }); box(g, 3.3, 0.35, 3.0, 0x6FB6FF, 0, 1.62, 0.6, { r: 0.15 });
    for (let q = 0; q < 6; q++) box(g, 1.0, 0.05, 0.9, [0xFFD36E, 0xFF8AD8, 0x7CE38B][q % 3], -1.05 + (q % 3) * 1.05, 1.81, 0.0 + Math.floor(q / 3) * 1.0);
    for (const sd of [-1, 1]) sph(g, 0.7, 0xFFF6E8, sd * 0.8, 1.85, -1.35, { s: [1.0, 0.45, 0.6] });
    for (const x of [-0.8, 0.8]) win(g, x, 3.3, -1.73, 0.5, 0.6); door(g, 0, 0.0, 2.42, 0.6, 1.0, 0x6A3E1A); for (const sd of [-1, 1]) sph(g, 0.22, 0xFFD36E, sd * 1.6, 4.35, -2.0, { seg: 10 });
    return { g, top: 4.7 }; };
  B.candle = () => { const g = group(); // a tall candle in a holder: dripping wax, a flickering flame
    cyl(g, 2.1, 2.3, 0.4, 0xFFC83A, 0, 0.2, 0, { metal: 0.6, rough: 0.3 }); tor(g, 1.0, 0.18, 0xFFC83A, 2.2, 1.0, 0, { metal: 0.6 });
    cyl(g, 1.4, 1.45, 6.5, 0xFFF2E0, 0, 3.65, 0, { seg: 28 }); for (let q = 0; q < 8; q++) { const a = q / 8 * 6.28 + 0.3, l = 0.6 + (q % 3) * 0.5; cap(g, 0.16, l, 0xFFFAF0, Math.cos(a) * 1.42, 6.6 - l / 2, Math.sin(a) * 1.42); }
    cyl(g, 0.05, 0.05, 0.4, 0x2A2E40, 0, 7.1, 0); const fl = group(); fl.position.y = 7.25; g.add(fl); sph(fl, 0.32, 0xFFB030, 0, 0.35, 0, { s: [1, 1.9, 1], glow: 2.6, seg: 14 }); sph(fl, 0.16, 0xFFF6C8, 0, 0.3, 0.05, { s: [1, 1.7, 1], glow: 3.0, seg: 10 }); pulse(fl, 0.12, 9);
    door(g, 0, 0.4, 1.4, 0.65, 1.1, 0xE8B064); win(g, 0, 3.2, 1.42, 0.4, 0.5); win(g, 0, 4.8, 1.42, 0.4, 0.5); win(g, -1.0, 4.0, 1.0, 0.35, 0.45, -0.8);
    return { g, top: 8.6 }; };
  B.coin = () => { const g = group(); const gd = { metal: 0.85, rough: 0.25 }; // a giant gold coin on its edge, on a little stand
    box(g, 3.2, 0.5, 2.0, 0x8A5A34, 0, 0.25, 0); const c = cyl(g, 2.6, 2.6, 0.7, 0xFFC83A, 0, 3.05, 0, { rx: PI / 2, seg: 48, ...gd });
    tor(g, 2.35, 0.12, 0xFFE27A, 0, 3.05, 0.36, { ...gd }); starSolid(g, 1.3, 0.12, 0xFFE27A, 0, 3.3, 0.36, gd);
    for (let q = 0; q < 36; q++) { const a = q / 36 * 6.28; box(g, 0.06, 0.72, 0.1, 0xE8A020, Math.cos(a) * 2.6, 3.05 + Math.sin(a) * 2.6, 0, { rz: a }); }
    door(g, 0, 0.5, 0.4, 0.55, 0.85, 0x8A5A34); win(g, -1.3, 2.2, 0.38, 0.32, 0.32); win(g, 1.3, 2.2, 0.38, 0.32, 0.32);
    return { g, top: 5.8 }; };
  B.funPark = () => { const g = group(); // a small amusement park: a ferris wheel, a carousel, and a little cake house
    const fw = group(); fw.position.set(-1.0, 2.9, -1.2); g.add(fw); for (const sd of [-1, 1]) { const l = cyl(g, 0.07, 0.09, 3.2, 0xFFFFFF, -1.0 + sd * 0.7, 1.45, -1.2, { rz: sd * 0.25 }); }
    const wh = group(); fw.add(wh); tor(wh, 2.0, 0.07, 0xFF5A8A, 0, 0, 0, {}); for (let q = 0; q < 8; q++) { const a = q / 8 * 6.28; const sp = cyl(wh, 0.03, 0.03, 2.0, 0xFFFFFF, Math.cos(a), Math.sin(a), 0, { rz: a + PI / 2 }); box(wh, 0.4, 0.4, 0.4, [0xFFD36E, 0x6FB6FF, 0x7CE38B, 0xFF8A1E][q % 4], Math.cos(a) * 2.0, Math.sin(a) * 2.0, 0); }
    spin(wh, 0.6, 'z'); bulbs(fw, Array.from({ length: 16 }, (_, q) => { const a = q / 16 * 6.28; return [Math.cos(a) * 2.0, Math.sin(a) * 2.0, 0.12]; }), 0.07);
    const cr = group(); cr.position.set(1.4, 0, -1.0); g.add(cr); cyl(cr, 1.2, 1.2, 0.2, 0xFFFFFF, 0, 0.1, 0); cyl(cr, 0.12, 0.12, 2.0, 0xFFD36E, 0, 1.1, 0); cone(cr, 1.4, 0.9, 0xFF5A6E, 0, 2.5, 0, { seg: 16 });
    const rot = group(); cr.add(rot); for (let q = 0; q < 6; q++) { const a = q / 6 * 6.28; cyl(rot, 0.03, 0.03, 1.8, 0xFFD36E, Math.cos(a) * 0.9, 1.1, Math.sin(a) * 0.9); sph(rot, 0.25, [0xFFFFFF, 0xFFB8D8, 0x6FB6FF][q % 3], Math.cos(a) * 0.9, 0.8, Math.sin(a) * 0.9, { s: [1.2, 0.8, 0.6], seg: 10 }); } spin(rot, 0.9);
    const ck = group(); ck.position.set(0.4, 0, 1.4); g.add(ck); cyl(ck, 1.1, 1.1, 0.9, 0xFFF3D6, 0, 0.45, 0, { seg: 24 }); cyl(ck, 1.12, 1.12, 0.12, 0xFF8AC8, 0, 0.95, 0, { seg: 24 }); cyl(ck, 0.8, 0.8, 0.7, 0xFFB8D8, 0, 1.35, 0, { seg: 24 });
    for (let q = 0; q < 10; q++) { const a = q / 10 * 6.28; sph(ck, 0.12, 0xFFFFFF, Math.cos(a) * 0.82, 1.72, Math.sin(a) * 0.82, { seg: 6 }); } sph(ck, 0.2, 0xD8263D, 0, 1.85, 0, { seg: 10 }); cyl(ck, 0.04, 0.04, 0.35, 0xFFF6C8, 0.3, 1.88, 0.1, { glow: 1 });
    door(ck, 0, 0.0, 1.1, 0.45, 0.65, 0x8A5A34); win(ck, -0.6, 0.5, 0.95, 0.22, 0.22, -0.55); win(ck, 0.6, 0.5, 0.95, 0.22, 0.22, 0.55);
    return { g, top: 5.2 }; };
  B.parrot = () => { const g = group(); // a bright macaw on a perch: red head, green body, blue-yellow wings, long tail
    cyl(g, 0.15, 0.2, 3.0, 0x8A5A34, -1.6, 1.5, -0.4); box(g, 3.6, 0.25, 0.3, 0x8A5A34, 0, 2.8, -0.3, { r: 0.1 });
    sph(g, 1.4, 0x3EB85A, 0, 4.4, 0, { s: [1, 1.35, 0.95], seg: 24 }); sph(g, 1.0, 0xE8323A, 0, 6.2, 0.15, { seg: 22 }); sph(g, 0.8, 0xFFD23A, 0, 4.0, 0.75, { s: [1, 1.3, 0.5], seg: 16 });
    cone(g, 0.32, 0.8, 0x2A2E40, 0, 5.95, 1.05, { rx: 2.2, seg: 10 }); sph(g, 0.35, 0xFFF3D6, 0, 6.15, 0.95, { s: [1, 0.7, 0.5], seg: 10 });
    for (const sd of [-1, 1]) { sph(g, 0.22, 0xFFFFFF, sd * 0.45, 6.45, 0.78, { seg: 10 }); sph(g, 0.11, 0x1A1A22, sd * 0.47, 6.48, 0.95, { seg: 8 }); sph(g, 0.8, 0x2F6AD8, sd * 1.3, 4.2, -0.35, { s: [0.3, 1.3, 0.75], rz: sd * 0.2, seg: 16 }); sph(g, 0.4, 0xFFD23A, sd * 1.38, 4.75, -0.1, { s: [0.28, 0.8, 0.5], rz: sd * 0.2, seg: 10 }); }
    const tl = cap(g, 0.35, 2.4, 0xE8323A, 0, 2.4, -1.0, { rx: -0.45 }); cap(g, 0.25, 2.0, 0x2F6AD8, 0, 2.2, -1.2, { rx: -0.55 });
    for (const sd of [-1, 1]) sph(g, 0.22, 0x2A2E40, sd * 0.4, 3.0, 0.05, { seg: 8 });
    door(g, 0, 3.35, 1.18, 0.5, 0.75, 0xFFD23A); win(g, 0, 4.6, 1.28, 0.32, 0.32);
    return { g, top: 7.3 }; };
  B.butterfly = () => { const g = group(); // a giant blue butterfly resting on a flower, its wings slowly opening and closing
    cyl(g, 0.3, 0.4, 2.2, 0x3E9A4E, 0, 1.1, 0); for (let q = 0; q < 6; q++) { const a = q / 6 * 6.28; const pt = sph(g, 0.9, 0xFFFFFF, Math.cos(a) * 0.8, 2.3, Math.sin(a) * 0.8, { s: [1, 0.35, 0.6], seg: 12 }); pt.rotation.y = -a; } sph(g, 0.5, 0xFFD36E, 0, 2.45, 0, { seg: 12 });
    cap(g, 0.38, 2.6, 0x2A2E5A, 0, 3.0, 0, { rx: PI / 2 }); sph(g, 0.45, 0x2A2E5A, 0, 3.0, 1.75, { seg: 14 }); for (const sd of [-1, 1]) { cyl(g, 0.03, 0.03, 1.2, 0x2A2E5A, sd * 0.25, 3.6, 2.1, { rz: -sd * 0.4, rx: 0.4 }); sph(g, 0.1, 0x6FB6FF, sd * 0.5, 4.1, 2.35, { glow: 1, seg: 8 }); }
    const wingM = (c) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.35, side: THREE.DoubleSide, roughness: 0.4, metalness: 0.2 });
    const ws = (a, b) => { const s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(a * 0.3, b * 0.9, a * 1.2, b * 1.1, a, b * 0.3); s.bezierCurveTo(a * 0.9, -b * 0.1, a * 0.4, -b * 0.2, 0, 0); return s; };
    for (const sd of [-1, 1]) { const pv = group(); pv.position.set(0, 3.05, 0); g.add(pv);
      for (const [a, b, c, zz] of [[3.6, 3.4, 0x2F7AE8, 0.6], [2.6, -2.4, 0x6FC8FF, -0.6]]) { const w = new THREE.Mesh(new THREE.ShapeGeometry(ws(a, b), 20), wingM(c)); w.rotation.x = -PI / 2; w.position.z = zz; w.scale.x = sd; pv.add(w);
        const dot = sph(pv, 0.35, 0xFFFFFF, sd * a * 0.6, 0.02, zz - b * 0.5 * Math.sign(b) * -1, { s: [1, 0.1, 1], glow: 0.6, seg: 10 }); }
      flap(pv, 'z', 0.35, 2.2, sd * 0.5, 0); }
    door(g, 0, 0, 0.42, 0.5, 0.85, 0x2A2E5A); win(g, 0, 3.0, 1.32, 0.25, 0.25);
    const w = group(); g.scale.setScalar(1.35); w.add(g); return { g: w, top: 6.4 * 1.35 }; };
  B.firGiant2 = () => recolor(B.firGiant(), { 0xD8263D: 0x6FB6FF, 0xFF5A6E: 0x8E6FD8 });
  B.catGinger = () => { const m = cat(0xFF9A3A, 0xFFE6C8, 0.92, 0xE8781A); return m; };
  B.elfTower = () => { const g = group(); const wl = 0xF4F2EA; // an elven tower: a slender white spire wound with vines, leaf-shaped roofs, the flag of Russia
    lathe(g, [[0, 0], [2.0, 0], [1.6, 0.8], [1.15, 3], [0.95, 10], [1.1, 12], [0.7, 14.5], [0, 14.6]], wl, 0, 0, 0, { seg: 28 });
    for (const [y, r] of [[3.0, 1.9], [8.0, 1.6], [12.0, 1.45]]) { lathe(g, [[0, y + 1.6], [0.5, y + 1.3], [r, y], [r * 0.9, y - 0.15], [0, y + 0.2]], 0x5AA87A, 0, 0, 0, { seg: 8, flat: true }); bulbs(g, Array.from({ length: 8 }, (_, q) => { const a = q / 8 * 6.28; return [Math.cos(a) * r * 0.95, y - 0.1, Math.sin(a) * r * 0.95]; }), 0.07); }
    const pts = []; for (let q = 0; q <= 80; q++) { const t = q / 80, a = t * 6.28 * 4, rr = 1.6 - t * 0.6; pts.push(new THREE.Vector3(Math.cos(a) * rr, 0.6 + t * 12.5, Math.sin(a) * rr)); }
    const v = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.08, 6), M(0x3E8A5E)); v.castShadow = true; g.add(v);
    for (let q = 0; q < 26; q++) { const p = pts[q * 3]; sph(g, 0.18, q % 3 ? 0x5AC87A : 0xFFFFFF, p.x * 1.05, p.y, p.z * 1.05, { s: [1, 0.5, 1], seg: 6, glow: q % 3 ? 0 : 0.5 }); }
    for (const [y, a] of [[1.8, 0.2], [5.5, -0.5], [9.5, 0.6], [13.3, 0]]) win(g, Math.sin(a) * 1.05, y, Math.cos(a) * 1.05, 0.3, 0.6, a);
    sph(g, 0.22, 0xBFE6FF, 0, 14.9, 0, { glow: 2, seg: 10 }); flag(g, 'ru', 0, 14.7, 0, 1.9, 1.25, 3.0); door(g, 0, 0, 1.86, 0.75, 1.3, 0x5AA87A);
    return { g, top: 18.6 }; };
  Object.assign(B, { _recolor: recolor, _starSolid: starSolid, _puffs: puffs, _windowsLine: windowsLine, _castle: castle, _star5: star5 });
  return B;
}
