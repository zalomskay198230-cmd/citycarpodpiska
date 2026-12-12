// SERIES 7 HOUSES — the new orders from the comments under series 6.
// Same rules as models.js: front faces +z, base at y = 0, footprint about 5 x 5, each returns { g, top }.
export function makeModels7(THREE, K, B, live) {
  const { box, cyl, sph, cone, tor, cap, win, door, bulbs, plate, cottage, tower, crowns, group, shape3, heart, cat, spin, canvasTex } = K;
  const flag = B._flag, lathe = B._lathe, wrap = B._wrap, flap = B._flap, recolor = B._recolor, starSolid = B._starSolid, puffs = B._puffs, castle = B._castle, palace = B._palace;
  const PI = Math.PI;
  const gd = { metal: 0.3, rough: 0.35, glow: 0.18 };
  const tri = (p, w, h, d, c, x, y, z, o = {}) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath(); return shape3(p, s, d, c, x, y, z - d / 2, o); };
  const fir = (p, x, z, s = 1, y = 0) => { cyl(p, 0.12 * s, 0.15 * s, 0.5 * s, 0x7A4E2A, x, y + 0.25 * s, z); for (let q = 0; q < 3; q++) cone(p, (0.9 - q * 0.22) * s, 0.9 * s, 0x2E8A4E, x, y + (0.8 + q * 0.5) * s, z, { seg: 8, flat: true }); };
  const texMat = (draw, rep = [1, 1], o = {}) => { const t = canvasTex(256, 256, draw); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); return new THREE.MeshStandardMaterial({ map: t, roughness: o.rough ?? 0.7 }); };
  const addMesh = (p, geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; p.add(m); return m; };
  const pretty = (wall, roof, fl, hearts) => { const m = cottage(wall, roof, { flowers: fl, door: 0xFFFFFF }); if (hearts) for (const x of [-1.1, 1.1]) heart(m.g, x, 2.25, 1.55, 0.18, hearts, 0.1, { glow: 0.8 });
    bulbs(m.g, Array.from({ length: 12 }, (_, q) => [-2.0 + q * 0.36, 2.95, 1.75]), 0.08); return m; };

  // ======================= the first house =======================
  B.palaceGeo = () => { const g = group(); const bl = 0x4A8AD0, wh = 0xFFFFFF; // for @geo_krii, "this house in the very centre of the island": a blue-and-white palace with columns, garlands, a fountain and an ice rink beside it
    box(g, 9.0, 0.3, 5.0, 0xE8E2D6, 0, 0.15, -0.6); box(g, 8.4, 2.4, 3.6, bl, 0, 1.5, -0.8); box(g, 8.6, 0.3, 3.8, wh, 0, 2.8, -0.8); box(g, 8.4, 1.8, 3.6, bl, 0, 3.85, -0.8); box(g, 8.6, 0.35, 3.8, wh, 0, 4.9, -0.8);
    box(g, 3.0, 4.3, 0.6, bl, 0, 2.45, 1.25); tri(g, 3.4, 1.2, 0.7, wh, 0, 4.6, 1.3); for (const x of [-1.2, -0.4, 0.4, 1.2]) cyl(g, 0.15, 0.17, 4.2, wh, x, 2.4, 1.75, { seg: 12 });
    for (const sd of [-1, 1]) { box(g, 1.6, 5.2, 4.2, bl, sd * 4.6, 2.6, -0.8); box(g, 1.8, 0.35, 4.4, wh, sd * 4.6, 5.3, -0.8); sph(g, 0.6, wh, sd * 4.6, 5.5, -0.8, { half: true, seg: 16 }); }
    for (const x of [-3.2, -2.4, 2.4, 3.2]) for (const y of [1.4, 3.8]) win(g, x, y, 1.01, 0.45, 0.85); for (const x of [-0.8, 0, 0.8]) win(g, x, 3.8, 1.56, 0.4, 0.8); door(g, 0, 0.3, 1.56, 0.9, 1.6, 0xFFFFFF);
    sph(g, 1.1, 0xE8EEF6, 0, 5.1, -0.8, { half: true, seg: 22, metal: 0.3 }); cyl(g, 0.08, 0.08, 1.2, wh, 0, 6.6, -0.8); flag(g, 'ru', 0, 6.1, -0.8, 0.9, 0.6, 1.1);
    bulbs(g, Array.from({ length: 40 }, (_, q) => { const t = q / 39; return [-4.3 + t * 8.6, 5.15 + Math.sin(t * PI * 6) * 0.15, 1.02]; }), 0.1); bulbs(g, Array.from({ length: 14 }, (_, q) => { const t = q / 13; return [-1.7 + t * 3.4, 4.6 + 1.2 * (1 - Math.abs(t * 2 - 1)), 1.7]; }), 0.1);
    const f = group(); f.position.set(-2.0, 0, 3.6); g.add(f); cyl(f, 1.5, 1.6, 0.45, 0xE8E2D6, 0, 0.23, 0, { seg: 28 }); cyl(f, 1.3, 1.3, 0.1, 0x6FD0F0, 0, 0.45, 0, { seg: 28, glow: 0.4 }); cyl(f, 0.18, 0.25, 1.1, 0xE8E2D6, 0, 0.9, 0, { seg: 12 }); cyl(f, 0.55, 0.4, 0.2, 0xE8E2D6, 0, 1.5, 0, { seg: 16 });
    const jet = group(); jet.position.y = 1.6; f.add(jet); for (let q = 0; q < 8; q++) { const a = q / 8 * 6.28; cap(jet, 0.06, 0.8, 0xBFEFFF, Math.cos(a) * 0.4, 0.35, Math.sin(a) * 0.4, { rx: Math.sin(a) * 0.7, rz: -Math.cos(a) * 0.7, glow: 0.8 }); } spin(jet, 1.2);
    const r = group(); r.position.set(2.3, 0, 3.8); g.add(r); cyl(r, 1.9, 1.9, 0.12, 0xDDF4FF, 0, 0.06, 0, { seg: 32, s: [1.2, 1, 0.8], glow: 0.35, rough: 0.1 }); for (let q = 0; q < 16; q++) { const a = q / 16 * 6.28; cyl(r, 0.05, 0.05, 0.5, 0xFFFFFF, Math.cos(a) * 2.25, 0.25, Math.sin(a) * 1.5); }
    bulbs(r, Array.from({ length: 16 }, (_, q) => { const a = q / 16 * 6.28; return [Math.cos(a) * 2.25, 0.55, Math.sin(a) * 1.5]; }), 0.08); fir(r, 2.8, -1.2, 1.1);
    for (const x of [-4.4, 4.4]) fir(g, x, 2.4, 1.3); return { g, top: 9.5 }; };

  // ======================= new orders =======================
  B.kremlinRU = () => { const g = group(); const r = 0xC83A2A; // the Kremlin with the Russian flag: a red tower with a green spire and a red star, red walls with battlements
    box(g, 4.8, 2.0, 0.8, r, 0, 1.0, -0.4); for (let q = 0; q < 9; q++) { box(g, 0.3, 0.45, 0.82, r, -2.2 + q * 0.55, 2.2, -0.4); }
    box(g, 1.8, 4.2, 1.8, r, 0, 2.1, 0.5); box(g, 1.4, 1.6, 1.4, 0xF2E6CC, 0, 5.0, 0.5); for (const sd of [-1, 1]) for (const zz of [-1, 1]) cone(g, 0.18, 0.7, 0x3E8A5A, sd * 0.85, 4.55, 0.5 + zz * 0.85, { seg: 6 });
    plate(g, 'XII', 0, 5.1, 1.21, 0.9, 0.9, '#F2E6CC', '#1A1A22'); cyl(g, 0.45, 0.45, 0.06, 0x1A1A22, 0, 5.1, 1.22, { rx: PI / 2, seg: 20 }); cyl(g, 0.4, 0.4, 0.07, 0xFFF4D8, 0, 5.1, 1.24, { rx: PI / 2, seg: 20 });
    cone(g, 0.85, 2.4, 0x3E8A5A, 0, 7.0, 0.5, { seg: 8 }); const st = group(); st.position.set(0, 8.6, 0.5); g.add(st); starSolid(st, 0.4, 0.15, 0xE8203A, 0, 0, 0, { glow: 1.6 }); spin(st, 0.6);
    door(g, 0, 0, 1.41, 0.8, 1.4, 0x5A3A28); flag(g, 'ru', 1.9, 2.0, -0.4, 1.4, 0.95, 2.6); fir(g, -2.0, 1.2, 0.9); return { g, top: 9.4 }; };
  B.leopard = () => { const g = group(); // a leopard-print house: golden walls with dark rosettes, a spotted roof, a leopard tail curling round the side
    const lm = texMat((c, w, h) => { c.fillStyle = '#E8B050'; c.fillRect(0, 0, w, h); for (let q = 0; q < 16; q++) { const x = (q * 97) % w, y = (q * 61 + (q % 3) * 40) % h, r = 20 + (q % 4) * 5; c.strokeStyle = '#2A1A10'; c.lineWidth = 11; c.beginPath(); c.arc(x, y, r, 0.3, 5.6); c.stroke(); c.fillStyle = '#B87A30'; c.beginPath(); c.arc(x, y, r * 0.55, 0, 6.29); c.fill(); } }, [1, 1]);
    addMesh(g, new THREE.BoxGeometry(4.2, 2.8, 3.2), lm, 0, 1.4, 0); const roof = new THREE.Shape(); roof.moveTo(-2.4, 0); roof.lineTo(2.4, 0); roof.lineTo(0, 1.6); roof.closePath(); const rg = new THREE.ExtrudeGeometry(roof, { depth: 3.6, bevelEnabled: false }); addMesh(g, rg, lm, 0, 2.8, -1.8);
    door(g, 0, 0, 1.61, 0.8, 1.35, 0x2A1A10); for (const x of [-1.3, 1.3]) win(g, x, 1.6, 1.61, 0.55, 0.55); const t = tor(g, 0.9, 0.22, 0xE8B050, 2.4, 1.2, -0.6, { arc: PI * 1.3, ry: PI / 2 }); sph(g, 0.26, 0x2A1A10, 2.4, 2.1, -1.3, { seg: 8 });
    for (const sd of [-1, 1]) { sph(g, 0.4, 0xE8B050, sd * 1.0, 4.4, 0.2, { seg: 10 }); sph(g, 0.2, 0x2A1A10, sd * 1.0, 4.45, 0.42, { seg: 8 }); } return { g, top: 5.0 }; };
  B.dragonGuard = () => { const g = group(); // a giant dragon in the clouds that guards the city: a green dragon with golden eyes and horns, wings spread, sitting on a cloud
    puffs(g, [[0, 0.6, 0, 1.6], [-1.6, 0.5, 0.6, 1.2], [1.6, 0.5, -0.4, 1.3], [0.4, 0.5, 1.6, 1.0], [-0.6, 0.5, -1.5, 1.1]], 0xFFFFFF);
    const m = B.toothless(); recolor(m, { 0x22242E: 0x2EA86A, 0xB8F06A: 0xFFD36E, 0xD8263D: 0xFFC83A }); m.g.scale.setScalar(1.1); m.g.position.y = 1.0; g.add(m.g);
    for (const sd of [-1, 1]) cone(g, 0.18, 1.0, 0xFFC83A, sd * 0.5, 6.9, 0.9, { rx: -0.3, rz: -sd * 0.3, seg: 8, ...gd }); for (let q = 0; q < 5; q++) cone(g, 0.2, 0.5, 0xFFC83A, 0, 4.6 - q * 0.5, -1.5 - q * 0.45, { rx: -0.6, seg: 4 });
    return { g, top: 8.4 }; };
  B.pinkTriangle = () => { const g = group(); // a pink triangle house: a tall A-frame in pink with a round window and a heart over the door
    tri(g, 4.6, 5.4, 3.6, 0xFF8AC0, 0, 0, 0); tri(g, 3.6, 4.2, 3.64, 0xFFD0E4, 0, 0.1, 0); door(g, 0, 0.1, 1.83, 0.8, 1.4, 0xFF5A9A); sph(g, 0.4, 0xFFF4C0, 0, 2.6, 1.8, { s: [1, 1, 0.2], glow: 0.9 });
    heart(g, 0, 1.85, 1.86, 0.2, 0xFF3A7A, 0.08, { glow: 0.8 }); bulbs(g, Array.from({ length: 16 }, (_, q) => { const t = q / 15; return [-2.3 + t * 4.6, 5.4 * (1 - Math.abs(t * 2 - 1)), 1.85]; }), 0.08); return { g, top: 5.8 }; };
  B.footballKG = () => { const g = group(); // a football pitch with the flag of Kyrgyzstan: green stripes, white lines, goals, small stands and a big flag
    for (let q = 0; q < 6; q++) box(g, 5.0 / 6, 0.08, 3.6, q % 2 ? 0x3EA84A : 0x4AB856, -2.5 + 5 / 12 + q * 5 / 6, 0.04, 0.4); box(g, 0.05, 0.1, 3.6, 0xFFFFFF, 0, 0.09, 0.4); tor(g, 0.5, 0.03, 0xFFFFFF, 0, 0.09, 0.4, { rx: PI / 2 });
    for (const sd of [-1, 1]) { const gl = group(); gl.position.set(sd * 2.4, 0, 0.4); g.add(gl); for (const z of [-0.6, 0.6]) cyl(gl, 0.04, 0.04, 0.8, 0xFFFFFF, 0, 0.4, z); cyl(gl, 0.04, 0.04, 1.2, 0xFFFFFF, 0, 0.8, 0, { rx: PI / 2 }); }
    for (let q = 0; q < 3; q++) box(g, 5.0, 0.35, 0.4, [0xE8203A, 0xFFD32A, 0xE8203A][q], 0, 0.2 + q * 0.35, -1.7 - q * 0.35);
    flag(g, 'kg', 0, 1.2, -2.6, 2.4, 1.6, 3.0); const b = B.soccerBall(); b.g.scale.setScalar(0.1); b.g.position.set(0.6, 0.08, 0.8); g.add(b.g); return { g, top: 5.8 }; };
  B.orange2 = () => { const g = group(); // a two-storey orange house: bright orange walls, white trims, a balcony, a dark roof
    box(g, 4.2, 4.4, 3.2, 0xFF8A2E, 0, 2.2, 0); box(g, 4.3, 0.15, 3.3, 0xFFFFFF, 0, 2.25, 0); tri(g, 4.8, 1.6, 3.6, 0x5A3A34, 0, 4.4, 0);
    for (const x of [-1.2, 1.2]) { win(g, x, 1.3, 1.61, 0.6, 0.7); win(g, x, 3.3, 1.61, 0.6, 0.7); } door(g, 0, 0, 1.61, 0.8, 1.4, 0xFFFFFF); box(g, 1.6, 0.1, 0.6, 0xFFFFFF, 0, 2.5, 1.9); for (let q = 0; q < 5; q++) cyl(g, 0.03, 0.03, 0.5, 0xFFFFFF, -0.7 + q * 0.35, 2.8, 2.15);
    win(g, 0, 3.3, 1.61, 0.55, 0.75); return { g, top: 6.2 }; };
  B.firCabin = () => { const g = group(); // a little house made of fir trees: a log cabin whose roof is a stack of fir branches, with cones and lights
    box(g, 3.8, 2.4, 3.0, 0x9A5A2A, 0, 1.2, 0); for (let q = 0; q < 6; q++) cyl(g, 0.12, 0.12, 3.9, 0x7A4420, 0, 0.2 + q * 0.4, 1.52, { rz: PI / 2 });
    for (let q = 0; q < 4; q++) { const w = 4.6 - q * 1.0; tri(g, w, 1.1, 3.4, 0x2E8A4E, 0, 2.4 + q * 0.7, 0, { flat: true }); } for (let q = 0; q < 6; q++) sph(g, 0.14, 0x8A5A2A, -1.6 + q * 0.64, 2.55, 1.75, { s: [1, 1.4, 1], seg: 8 });
    door(g, 0, 0, 1.53, 0.75, 1.3, 0x5A3A1A); for (const x of [-1.2, 1.2]) win(g, x, 1.3, 1.53, 0.5, 0.5); crowns.star(0xFFD36E)(g, 4.9); bulbs(g, Array.from({ length: 16 }, (_, q) => { const t = q / 15; return [-2.2 + t * 4.4, 2.5 + 3.0 * (1 - Math.abs(t * 2 - 1)), 1.4]; }), 0.08);
    fir(g, -2.4, 1.6, 1.0); fir(g, 2.4, 1.4, 0.9); return { g, top: 7.6 }; };
  B.roundRainbow = () => { const g = group(); const cols = [0xFF6B6B, 0xFFB86B, 0xFFE36B, 0x7CE38B, 0x6FB6FF, 0x9A7AE8]; // a big round multicoloured house: a drum of rainbow rings under a rainbow dome
    for (let q = 0; q < 6; q++) cyl(g, 2.5, 2.5, 0.6, cols[q], 0, 0.3 + q * 0.6, 0, { seg: 36 }); sph(g, 2.5, 0xFFFFFF, 0, 3.6, 0, { half: true, seg: 36 });
    for (let q = 0; q < 6; q++) tor(g, 2.45 - q * 0.0, 0.12, cols[q], 0, 3.6, 0, { rx: 0, ry: q * PI / 6, arc: PI }); sph(g, 0.35, 0xFFD36E, 0, 6.15, 0, { glow: 1.2, seg: 12 });
    door(g, 0, 0, 2.5, 0.8, 1.4, 0xFFFFFF); for (const a of [-0.9, 0.9, 2.2, -2.2]) win(g, Math.sin(a) * 2.5, 2.4, Math.cos(a) * 2.5, 0.5, 0.6, a); return { g, top: 6.6 }; };
  B.dragonRed = () => { const m = B.toothless(); recolor(m, { 0x22242E: 0xD8402A, 0xB8F06A: 0xFFD36E }); return m; };
  B.capybara = () => { const g = group(); const br = 0xA8784A; // a capybara with a mandarin on its head: a big calm brown capybara, little ears, a door in its chest
    sph(g, 2.3, br, 0, 2.1, -0.4, { s: [1, 0.85, 1.2], seg: 26 }); box(g, 2.4, 2.0, 2.2, br, 0, 3.4, 1.3, { r: 0.9 }); box(g, 1.2, 0.5, 0.3, 0x5A3A22, 0, 2.6, 2.4, { r: 0.2 });
    for (const sd of [-1, 1]) { sph(g, 0.22, 0x1A1A22, sd * 0.75, 3.9, 2.4, { seg: 8 }); sph(g, 0.3, br, sd * 1.0, 4.55, 0.9, { s: [1, 1, 0.6], seg: 10 }); cyl(g, 0.4, 0.45, 1.2, br, sd * 1.2, 0.6, 1.0); }
    sph(g, 0.75, 0xFF8A1E, 0, 5.05, 1.2, { s: [1, 0.85, 1], seg: 18 }); sph(g, 0.4, 0x3EA84A, 0.3, 5.75, 1.2, { s: [1, 0.2, 0.5], rz: 0.4, seg: 10 });
    door(g, -1.4, 0.1, 1.5, 0.7, 1.1, 0x5A3A1A, -0.5); return { g, top: 6.4 }; };
  B.prettyNormal = () => pretty(0xFFF4E0, 0x3A8AE8, 0xFF8AD8);
  B.snowmanTower = () => { const g = group(); // a 10 000-floor snowman: three stacked white towers getting narrower, windows all over, a carrot nose, a scarf and a top hat on top
    const parts = [[2.4, 14], [1.9, 11], [1.4, 8]]; let y = 0; for (const [r, h] of parts) { cyl(g, r, r * 1.05, h, 0xFFFFFF, 0, y + h / 2, 0, { seg: 24 }); for (let k = 1; k < h; k += 1.3) for (const a of [0, 0.7, -0.7, 2.6, -2.6]) win(g, Math.sin(a) * r, y + k, Math.cos(a) * r, 0.28, 0.4, a); y += h; }
    for (let q = 0; q < 3; q++) sph(g, 0.25, 0x1A1A22, 0, 16 + q * 2.5, 1.95, { seg: 8 }); cone(g, 0.35, 1.8, 0xFF8A1E, 0, y - 4, 2.2, { rx: PI / 2 }); for (const sd of [-1, 1]) sph(g, 0.22, 0x1A1A22, sd * 0.55, y - 2.6, 1.32, { seg: 8 });
    tor(g, 1.75, 0.35, 0xD8263D, 0, y - 8.3, 0, { rx: PI / 2 }); cyl(g, 1.6, 1.6, 0.2, 0x1A1A22, 0, y + 0.1, 0, { seg: 22 }); cyl(g, 1.0, 1.0, 1.8, 0x1A1A22, 0, y + 1.1, 0, { seg: 22 }); cyl(g, 1.02, 1.02, 0.3, 0xD8263D, 0, y + 0.45, 0, { seg: 22 });
    plate(g, '10000', 0, 2.2, 2.42, 1.9, 0.7, '#1A1D44', '#FFD36E'); door(g, 0, 0, 2.43, 0.9, 1.3, 0x3A8AE8); return { g, top: y + 2.6 }; };
  B.prettyPeach = () => pretty(0xFFD8C0, 0xE86A5A, 0xFFFFFF, 0xFF6FA8);
  B.policeBaitur = () => B.police();
  B.catHouse = () => { const m = cat(0xFFB060, 0xFFF0D8, 1.0, 0xE88A30); door(m.g, 0, 0.1, 1.45, 0.6, 1.0, 0x8A5A34, 0, -0.3); return m; };
  B.school33 = () => { const g = group(); // School No. 33: a long three-storey school, a big sign, a clock, a flag, a sports corner
    box(g, 5.0, 4.2, 2.8, 0xF4E0B0, 0, 2.1, -0.4); box(g, 5.1, 0.25, 2.9, 0xC8503A, 0, 4.3, -0.4); for (const y of [1.0, 2.3, 3.5]) for (let q = 0; q < 5; q++) if (!(y < 1.5 && q === 2)) win(g, -2.0 + q * 1.0, y, 1.01, 0.55, 0.7);
    door(g, 0, 0, 1.01, 0.9, 1.5, 0x8A5A34); plate(g, 'ШКОЛА №33', 0, 4.75, 1.0, 3.4, 0.6, '#2F5AC8', '#FFFFFF'); cyl(g, 0.45, 0.45, 0.08, 0xFFFFFF, 1.9, 4.75, 1.02, { rx: PI / 2, seg: 20 });
    flag(g, 'kg', -2.2, 4.4, -0.4, 1.0, 0.65, 1.4); for (const x of [-2.2, 2.2]) fir(g, x, 1.8, 0.8); box(g, 1.6, 0.1, 0.8, 0xFFFFFF, 0, 1.75, 1.4); return { g, top: 6.6 }; };
  B.builderHouse = () => { const g = group(); // a builder's house: a half-built house in scaffolding, a yellow crane lifting a beam, a hard hat on the sign
    box(g, 3.6, 2.4, 2.8, 0xD87A4A, -0.4, 1.2, 0); for (let y = 0; y < 3; y++) for (let x = 0; x < 5; x++) box(g, 0.68, 0.3, 0.1, 0xC86A3A, -2.0 + x * 0.72 + (y % 2) * 0.36, 2.6 + y * 0.32, 1.42);
    for (const x of [-2.4, 1.6]) for (const z of [-1.6, 1.6]) cyl(g, 0.05, 0.05, 4.2, 0xC9CED8, x, 2.1, z); for (const y of [1.4, 2.8, 4.0]) { box(g, 4.0, 0.06, 0.06, 0xC9CED8, -0.4, y, 1.6); box(g, 4.0, 0.12, 0.5, 0xB88A4A, -0.4, y - 0.05, 1.85); }
    const cr = group(); cr.position.set(2.2, 0, -0.8); g.add(cr); for (let q = 0; q < 8; q++) box(cr, 0.45, 0.9, 0.45, q % 2 ? 0xFFC83A : 0xE8A820, 0, 0.45 + q * 0.9, 0); const arm = group(); arm.position.y = 7.4; cr.add(arm);
    box(arm, 5.0, 0.35, 0.35, 0xFFC83A, -1.6, 0, 0); box(arm, 0.7, 0.5, 0.5, 0x8A8E9A, 0.9, 0, 0); cyl(arm, 0.02, 0.02, 3.0, 0x1A1A22, -3.4, -1.5, 0); box(arm, 1.6, 0.18, 0.18, 0xD8263D, -3.4, -3.1, 0); flap(arm, 'y', 0.4, 0.6, 0);
    door(g, -0.4, 0, 1.41, 0.8, 1.3, 0x8A5A34); plate(g, 'СТРОИТЕЛЬ', -0.4, 2.15, 1.47, 2.0, 0.35, '#FFC83A', '#1A1A22'); sph(g, 0.45, 0xFFC83A, -2.6, 0.4, 2.0, { half: true, seg: 14 }); return { g, top: 8.4 }; };
  B.snowHouse = () => { const m = cottage(0xF4FAFF, 0xFFFFFF, { door: 0x6FB6FF }); const g = m.g; // a snowy house: snow walls, a thick snow roof, icicles, a snowman by the door
    puffs(g, [[-1.4, 4.6, 0, 0.8], [0, 4.9, 0, 0.9], [1.4, 4.6, 0, 0.8]], 0xFFFFFF); for (let q = 0; q < 12; q++) cone(g, 0.08, 0.45 + (q % 3) * 0.15, 0xCFF0FF, -2.1 + q * 0.38, 2.95, 1.75, { rx: PI, glow: 0.4, seg: 6 });
    sph(g, 0.5, 0xFFFFFF, 2.2, 0.5, 2.0, { seg: 12 }); sph(g, 0.35, 0xFFFFFF, 2.2, 1.2, 2.0, { seg: 12 }); cone(g, 0.06, 0.3, 0xFF8A1E, 2.2, 1.2, 2.4, { rx: PI / 2 }); m.top = 5.8; return m; };
  B.orangeFruit = () => { const m = B.mandarin(); recolor(m, { 0xFF8A1E: 0xFF9A10 }); const g = m.g; // an orange: with a juicy slice cut out of it
    for (let q = 0; q < 8; q++) { const a = -PI / 2 + q / 8 * PI * 0.5 - 0.2; box(g, 0.1, 1.6, 0.6, 0xFFF0C0, 2.0 + Math.cos(a) * 0.1, 3.6, 0.6 + q * 0.0, { ry: a, glow: 0.2 }); } sph(g, 0.9, 0xFFB43A, 2.6, 3.4, 0.9, { s: [0.4, 1, 0.9], seg: 14 }); return m; };
  B.strawberry = () => { const g = group(); // a strawberry house: a big red berry with yellow seeds, a green leafy cap, a door and windows
    lathe(g, [[0, 0.2], [1.4, 0.5], [2.3, 1.6], [2.5, 3.0], [2.2, 4.2], [1.4, 4.9], [0, 5.0]], 0xE8203A, 0, 0, 0, { seg: 32, rough: 0.35 });
    for (let q = 0; q < 46; q++) { const t = 0.15 + (q % 9) / 10, a = q * 2.4, r = [1.4, 2.0, 2.4, 2.5, 2.45, 2.3, 2.0, 1.6, 1.2][q % 9]; sph(g, 0.07, 0xFFE36E, Math.cos(a) * r, 0.6 + (q % 9) * 0.5, Math.sin(a) * r, { s: [1, 1.5, 1], seg: 6 }); }
    for (let q = 0; q < 7; q++) { const a = q / 7 * 6.28; sph(g, 0.6, 0x3EA84A, Math.cos(a) * 0.9, 5.0, Math.sin(a) * 0.9, { s: [1.3, 0.2, 0.5], ry: -a, seg: 10 }); } cyl(g, 0.12, 0.15, 0.8, 0x3E8A2A, 0, 5.4, 0);
    door(g, 0, 0.4, 2.35, 0.8, 1.2, 0x8A1A22, 0, -0.1); for (const a of [-0.8, 0.8]) win(g, Math.sin(a) * 2.45, 2.8, Math.cos(a) * 2.45, 0.45, 0.5, a); return { g, top: 6.0 }; };
  B.mountainHouse = () => { const g = group(); // a mountain house: a rocky peak with a snowy cap, a chalet halfway up, a path and firs
    cone(g, 2.7, 8.5, 0x8A8E9A, 0, 4.25, -0.7, { seg: 8, flat: true }); cone(g, 1.1, 3.4, 0xFFFFFF, 0, 6.8, -0.7, { seg: 8, flat: true }); cone(g, 1.9, 5.0, 0x7A7E8A, -1.6, 2.5, -0.5, { seg: 7, flat: true }); cone(g, 0.7, 1.6, 0xFFFFFF, -1.6, 4.25, -0.5, { seg: 7, flat: true });
    const c = group(); c.position.set(0.6, 1.4, 1.2); g.add(c); box(c, 2.2, 1.4, 1.6, 0xB87A4A, 0, 0.7, 0); tri(c, 2.8, 1.1, 2.0, 0x7A3A2A, 0, 1.4, 0); box(c, 2.4, 0.15, 0.6, 0x8A5A34, 0, 0.0, 1.0); door(c, 0, 0, 0.81, 0.55, 0.9, 0x5A3A1A); win(c, -0.7, 0.75, 0.81, 0.35, 0.35); win(c, 0.7, 0.75, 0.81, 0.35, 0.35);
    box(g, 0.9, 1.4, 0.8, 0x7A7E8A, 0.6, 0.7, 1.4); for (const [x, z] of [[-2.2, 1.6], [2.2, 1.8], [2.4, -0.6]]) fir(g, x, z, 0.9); return { g, top: 9.0 }; };
  B.ferrariHouse = () => { const g = group(); const red = 0xE0102A; // a Ferrari house: a giant low red sports car, a yellow badge, glowing headlights, wide wheels
    const c = group(); c.rotation.y = 0.5; g.add(c); box(c, 5.0, 1.0, 2.6, red, 0, 0.9, 0, { r: 0.45, metal: 0.3, rough: 0.25 }); box(c, 2.4, 0.8, 2.2, red, -0.3, 1.7, 0, { r: 0.4, metal: 0.3, rough: 0.25 }); box(c, 2.2, 0.6, 2.25, 0x2A3A4A, -0.3, 1.75, 0, { r: 0.3, metal: 0.5 });
    for (const x of [-1.7, 1.7]) for (const z of [-1.3, 1.3]) { cyl(c, 0.55, 0.55, 0.45, 0x1A1A22, x, 0.55, z, { rx: PI / 2, seg: 16 }); cyl(c, 0.3, 0.3, 0.47, 0xC9CED8, x, 0.55, z, { rx: PI / 2, seg: 12, metal: 0.7 }); }
    box(c, 0.5, 0.6, 0.06, 0xFFD32A, 2.52, 1.05, 0, { ry: PI / 2 }); for (const z of [-0.85, 0.85]) box(c, 0.08, 0.2, 0.5, 0xFFFFF0, 2.52, 1.05, z, { glow: 2 }); box(c, 0.3, 0.1, 2.4, 0x1A1A22, -2.5, 1.6, 0);
    door(c, -0.3, 0.6, 1.31, 0.8, 0.9, 0x8A0A1A); plate(c, 'FERRARI', 0, 1.0, 1.31, 1.8, 0.35, '#E0102A', '#FFD32A'); return { g, top: 3.2 }; };
  B.mansionPool = () => { const g = group(); // a two-storey mansion with a pool and a car: white with wood panels, big windows, a blue pool and a car at the door
    box(g, 3.6, 1.8, 2.4, 0xFFFFFF, -0.6, 0.9, -0.9); box(g, 2.8, 1.6, 2.4, 0xC89A6A, -0.2, 2.6, -0.9); box(g, 3.8, 0.15, 2.6, 0x3A3E4A, -0.6, 1.85, -0.9); box(g, 3.0, 0.15, 2.6, 0x3A3E4A, -0.2, 3.45, -0.9);
    box(g, 3.0, 1.2, 0.06, 0xBFE6FF, -0.6, 0.9, 0.31, { glow: 0.5 }); box(g, 2.0, 1.0, 0.06, 0xBFE6FF, -0.2, 2.6, 0.31, { glow: 0.5 }); box(g, 2.2, 0.12, 1.4, 0x3AC8E8, 1.4, 0.06, 1.3, { glow: 0.35 }); box(g, 2.5, 0.14, 1.7, 0xFFFFFF, 1.4, 0.03, 1.3);
    const car = group(); car.position.set(-1.6, 0, 1.6); car.scale.setScalar(0.35); car.rotation.y = 0.3; g.add(car); box(car, 3.8, 0.8, 1.7, 0x2A2A34, 0, 0.75, 0, { r: 0.35 }); box(car, 1.8, 0.65, 1.55, 0xBFE6FF, -0.3, 1.45, 0, { r: 0.25 }); for (const x of [-1.2, 1.2]) for (const z of [-0.85, 0.85]) cyl(car, 0.4, 0.4, 0.3, 0x111111, x, 0.4, z, { rx: PI / 2 });
    for (const x of [2.4]) fir(g, x, -1.4, 0.8); return { g, top: 4.2 }; };
  B.burjAgain = () => B.burj();
  B.gingerHug = () => { const g = group(); // a gingerbread man hugging a teddy bear
    const gm = B.gingerMan(); const gs = 0.85; gm.g.scale.setScalar(gs); g.add(gm.g);
    const b = group(); b.position.set(0, 1.6, 1.3); g.add(b); const br = 0x9A6A3A; sph(b, 0.9, br, 0, 0.9, 0, { seg: 16 }); sph(b, 0.65, br, 0, 2.1, 0.1, { seg: 14 }); for (const sd of [-1, 1]) { sph(b, 0.25, br, sd * 0.5, 2.6, 0, { seg: 10 }); sph(b, 0.08, 0x1A1A22, sd * 0.22, 2.2, 0.68, { seg: 6 }); }
    sph(b, 0.25, 0xD8B07A, 0, 2.0, 0.65, { seg: 10 }); sph(b, 0.07, 0x1A1A22, 0, 2.08, 0.88, { seg: 6 }); tor(b, 0.6, 0.08, 0xE8203A, 0, 1.6, 0.1, { rx: PI / 2 }); heart(b, 0, 1.0, 0.88, 0.2, 0xFF5A8A, 0.06, { glow: 0.6 });
    for (const sd of [-1, 1]) cap(g, 0.32, 1.4, 0xC8843A, sd * 0.8, 2.9, 1.3, { rz: sd * 1.3, ry: sd * 0.4 }); return { g, top: Math.max(gm.top * gs, 5.5) }; };
  B.hasbik = () => { const g = group(); // Hasbik's little house: a small cosy house with a big golden champion belt across the front and a name sign
    const m = cottage(0xF4F0E8, 0x1A1A22, { door: 0xD8263D }); m.g.scale.setScalar(0.85); g.add(m.g); box(g, 4.0, 0.5, 0.15, 0x1A1A22, 0, 1.6, 1.42); box(g, 1.3, 0.85, 0.2, 0xFFC83A, 0, 1.6, 1.5, { ...gd, r: 0.15 });
    sph(g, 0.22, 0xE8203A, 0, 1.6, 1.62, { seg: 10, glow: 0.5 }); for (const x of [-1.2, 1.2]) box(g, 0.45, 0.4, 0.18, 0xFFC83A, x, 1.6, 1.47, gd); plate(g, 'ХАСБИК', 0, 4.4, 0.5, 2.0, 0.5, '#1A1A22', '#FFC83A');
    for (const sd of [-1, 1]) sph(g, 0.4, 0xD8263D, sd * 2.4, 0.9, 1.8, { s: [1, 1.1, 1.3], seg: 12 }); return { g, top: 5.0 }; };
  B.wrestler = () => { const g = group(); // a wrestler's house with a billiard table in the yard: a sporty house with a trophy and a mat sign, a green billiard table with balls
    box(g, 3.4, 2.8, 2.4, 0x3A5AA8, -0.6, 1.4, -1.0); tri(g, 3.8, 1.2, 2.8, 0xD8263D, -0.6, 2.8, -1.0); plate(g, 'БОРЕЦ', -0.6, 2.35, 0.21, 1.6, 0.4, '#FFC83A', '#1A1A22'); door(g, -0.6, 0, 0.21, 0.7, 1.3, 0xFFFFFF); win(g, -1.7, 1.4, 0.21, 0.45, 0.5); win(g, 0.5, 1.4, 0.21, 0.45, 0.5);
    const cup = group(); cup.position.set(1.7, 2.8, -1.0); g.add(cup); cyl(cup, 0.25, 0.35, 0.3, 0xFFC83A, 0, 0.15, 0, gd); cyl(cup, 0.05, 0.05, 0.4, 0xFFC83A, 0, 0.5, 0, gd); lathe(cup, [[0, 0.7], [0.15, 0.7], [0.45, 0.95], [0.5, 1.4], [0, 1.4]], 0xFFC83A, 0, 0, 0, gd); spin(cup, 0.8); box(g, 0.9, 2.8, 0.9, 0x3A5AA8, 1.7, 1.4, -1.0);
    const t = group(); t.position.set(0.4, 0, 1.6); t.rotation.y = 0.2; g.add(t); box(t, 2.6, 0.18, 1.4, 0x6A3A1A, 0, 0.85, 0); box(t, 2.4, 0.05, 1.2, 0x1F8A4A, 0, 0.96, 0); for (const x of [-1.1, 1.1]) for (const z of [-0.55, 0.55]) box(t, 0.18, 0.85, 0.18, 0x6A3A1A, x, 0.42, z);
    [[0.6, 0, 0xFFFFFF], [-0.4, 0.2, 0xE8203A], [-0.55, -0.1, 0xFFD32A], [-0.3, -0.25, 0x2F5AC8], [-0.7, 0.25, 0x1A1A22]].forEach(([x, z, c]) => sph(t, 0.08, c, x, 1.06, z, { seg: 8 })); cyl(t, 0.025, 0.025, 1.6, 0xD8B07A, 0.9, 1.1, 0.3, { rz: PI / 2 - 0.1 });
    return { g, top: 4.6 }; };
  B.tower100000 = () => tower(0x8AD8E8, 44, '100000', crowns.star(0xFFD36E));
  B.tower1000a = () => tower(0xFFB06A, 22, '1000', crowns.heart(0xFF5A8A));
  B.parisHouse = () => { const g = group(); // Paris: a little Eiffel Tower over a Parisian house with a grey mansard roof and a café awning
    const e = group(); e.position.set(1.2, 0, -0.9); g.add(e); const ec = 0x6A5440;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(e, 0.12, 0.2, 5.4, ec, sx * 0.85, 2.4, sz * 0.85, { rz: sx * 0.18, rx: -sz * 0.18 }); box(e, 2.2, 0.25, 2.2, ec, 0, 2.2, 0); tor(e, 0.5, 0.1, ec, 0, 1.6, 0.95, { arc: PI });
    box(e, 0.9, 0.2, 0.9, ec, 0, 5.1, 0); for (let q = 0; q < 4; q++) cyl(e, 0.07, 0.14, 4.2, ec, (q % 2 ? 1 : -1) * 0.22, 7.2, (q < 2 ? 1 : -1) * 0.22, { rz: (q % 2 ? 1 : -1) * 0.06, rx: (q < 2 ? 1 : -1) * 0.06 }); cyl(e, 0.05, 0.05, 1.4, ec, 0, 9.9, 0); sph(e, 0.12, 0xFFF4C0, 0, 10.6, 0, { glow: 2, seg: 8 });
    bulbs(e, Array.from({ length: 14 }, (_, q) => { const t = q / 13; return [0.85 - t * 0.6, 0.4 + t * 9.0, 0.85 - t * 0.6]; }), 0.07);
    const h = group(); h.position.set(-1.0, 0, 0.8); g.add(h); box(h, 2.6, 2.4, 2.0, 0xF2E6CC, 0, 1.2, 0); box(h, 2.7, 0.9, 2.1, 0x5A6A7A, 0, 2.85, 0, { r: 0.2 }); for (const x of [-0.7, 0.7]) win(h, x, 1.5, 1.01, 0.45, 0.65); door(h, 0, 0, 1.01, 0.6, 1.1, 0x2F5AC8);
    for (let q = 0; q < 5; q++) box(h, 0.52, 0.08, 0.6, q % 2 ? 0xFFFFFF : 0xD8263D, -1.04 + q * 0.52, 1.2, 1.25, { rx: 0.35 }); plate(h, 'PARIS', 0, 2.0, 1.02, 1.4, 0.3, '#1A1A22', '#FFFFFF'); return { g, top: 11.2 }; };
  B.topkapi = () => { const m = palace(0xF4EAD8, [0x6A8AA8, 0x8AA0B8]); const g = m.g; // Topkapı Palace: an Ottoman palace with lead-grey domes, plus the slender Tower of Justice with a cone spire and a red flag with a crescent
    const t = group(); t.position.set(-2.8, 0, -1.6); g.add(t); box(t, 1.0, 5.6, 1.0, 0xF4EAD8, 0, 2.8, 0); box(t, 1.2, 0.3, 1.2, 0xC8B89A, 0, 5.7, 0); cyl(t, 0.5, 0.5, 1.4, 0xF4EAD8, 0, 6.5, 0, { seg: 8 }); cone(t, 0.7, 2.0, 0x6A8AA8, 0, 8.2, 0, { seg: 8 }); cyl(t, 0.03, 0.03, 0.8, 0xFFD36E, 0, 9.5, 0);
    for (let q = 0; q < 4; q++) win(t, Math.sin(q * PI / 2) * 0.51, 6.5, Math.cos(q * PI / 2) * 0.51, 0.2, 0.5, q * PI / 2); const fl = group(); fl.position.set(-0.05, 9.6, 0); t.add(fl); plate(fl, '☪', 0.45, -0.25, 0, 0.9, 0.55, '#D8263D', '#FFFFFF'); flap(fl, 'y', 0.25, 1.5, 0);
    box(g, 2.2, 1.6, 0.6, 0xF4EAD8, 0, 0.8, 2.2); tor(g, 0.55, 0.12, 0xC8B89A, 0, 1.0, 2.52, { arc: PI }); door(g, 0, 0, 2.52, 0.8, 1.0, 0x2E5A8A); m.top = Math.max(m.top, 10.0); return m; };
  B.gym = () => { const g = group(); // a fun sports gym: a big hall with a curved roof, the sign "СПОРТЗАЛ", a giant dumbbell on the roof, a basketball hoop and a ball
    box(g, 4.8, 2.6, 3.4, 0xFF8A3A, 0, 1.3, -0.2); cyl(g, 1.75, 1.75, 4.8, 0x2F5AC8, 0, 2.6, -0.2, { rz: PI / 2, seg: 24, s: [1, 1, 0.4] }); box(g, 4.0, 1.2, 0.06, 0xBFE6FF, 0, 1.4, 1.51, { glow: 0.5 });
    plate(g, 'СПОРТЗАЛ', 0, 2.3, 1.52, 3.0, 0.45, '#1A1A22', '#FFD32A'); door(g, 0, 0, 1.52, 0.8, 1.1, 0xFFFFFF);
    const db = group(); db.position.set(0, 3.7, -0.2); g.add(db); cyl(db, 0.12, 0.12, 2.6, 0xC9CED8, 0, 0, 0, { rz: PI / 2, metal: 0.6 }); for (const sd of [-1, 1]) cyl(db, 0.6, 0.6, 0.35, 0x1A1A22, sd * 1.1, 0, 0, { rz: PI / 2, seg: 18 }); flap(db, 'z', 0.15, 1.6, 0);
    cyl(g, 0.06, 0.06, 2.6, 0xC9CED8, 2.6, 1.3, 1.6); box(g, 0.9, 0.6, 0.06, 0xFFFFFF, 2.6, 2.7, 1.55); tor(g, 0.25, 0.03, 0xFF5A1E, 2.6, 2.45, 1.8, { rx: PI / 2 }); sph(g, 0.25, 0xFF7A2A, 2.0, 0.25, 2.2, { seg: 12 });
    heart(g, -1.9, 2.3, 1.55, 0.2, 0xFF3A7A, 0.06, { glow: 0.8 }); return { g, top: 5.0 }; };
  B.meccaBig = () => { const g = group(); // Mecca: the Kaaba in the middle of a white courtyard ringed by arches and minarets, the clock tower rising behind
    cyl(g, 3.0, 3.1, 0.2, 0xF8F6F0, 0, 0.1, 0, { seg: 40 }); const k = B.kaaba(); k.g.scale.setScalar(0.7); k.g.position.set(0, 0.2, 0.3); g.add(k.g);
    for (let q = 0; q < 18; q++) { const a = q / 18 * 6.28; if (Math.abs(Math.sin(a / 2)) < 0.2) continue; box(g, 0.5, 1.2, 0.35, 0xFFFFFF, Math.sin(a) * 2.9, 0.8, Math.cos(a) * 2.9, { ry: a }); }
    for (const a of [0.7, -0.7, 2.4, -2.4]) { cyl(g, 0.16, 0.2, 4.2, 0xFFFFFF, Math.sin(a) * 3.0, 2.3, Math.cos(a) * 3.0, { seg: 10 }); cone(g, 0.2, 0.7, 0xFFD36E, Math.sin(a) * 3.0, 4.75, Math.cos(a) * 3.0, { seg: 10 }); }
    const t = group(); t.position.set(0, 0, -3.2); g.add(t); box(t, 1.6, 9.0, 1.6, 0xE8E2D6, 0, 4.5, 0); box(t, 1.9, 1.9, 1.9, 0xE8E2D6, 0, 9.9, 0); for (let q = 0; q < 4; q++) { const a = q * PI / 2; cyl(t, 0.75, 0.75, 0.08, 0xFFFFFF, Math.sin(a) * 0.98, 9.9, Math.cos(a) * 0.98, { rx: PI / 2, rz: 0, ry: a, seg: 24, glow: 0.9 }); }
    cone(t, 0.7, 2.4, 0xFFD36E, 0, 12.0, 0, { seg: 12, ...gd }); cyl(t, 0.03, 0.03, 1.0, 0xFFD36E, 0, 13.6, 0); for (let y = 1.2; y < 8.5; y += 1.0) win(t, 0, y, 0.81, 0.3, 0.5); return { g, top: 14.4 }; };
  B.kaabaAyisha = () => B.kaabaBig();
  B.mosqueAdilet = () => { const m = B.mosque(0x2E8A5A, 0xFFFFFF, 2); flag(m.g, 'kg', -2.0, 3.0, 1.0, 1.6, 1.05, 2.4); return m; };
  B.mosqueElmar = () => B.mosque(0x6FB6FF, 0xFFF8EC, 4);
  B.iceMall = () => { const g = group(); // an ice-cream shopping mall: a pastel mall with glass doors, a sign, and giant ice-cream cones on the roof
    box(g, 4.8, 2.8, 3.4, 0xFFD0E4, 0, 1.4, 0); box(g, 4.9, 0.25, 3.5, 0xFFFFFF, 0, 2.9, 0); box(g, 3.2, 1.4, 0.06, 0xBFE6FF, 0, 0.75, 1.71, { glow: 0.5 }); for (const x of [-0.4, 0.4]) box(g, 0.04, 1.4, 0.08, 0xFFFFFF, x, 0.75, 1.73);
    plate(g, 'МОРОЖЕНОЕ', 0, 2.1, 1.72, 3.6, 0.55, '#FF6FA8', '#FFFFFF'); for (let q = 0; q < 8; q++) box(g, 0.6, 0.1, 0.7, q % 2 ? 0xFFFFFF : 0x6FC8E8, -2.1 + q * 0.6, 1.65, 2.0, { rx: 0.4 });
    for (const [x, c] of [[-1.5, 0xFFB8D8], [0, 0xFFF0C0], [1.5, 0x9AE0B0]]) { cone(g, 0.5, 1.4, 0xD8A060, x, 3.7, 0, { rx: PI, seg: 14 }); sph(g, 0.6, c, x, 4.6, 0, { seg: 16 }); sph(g, 0.45, c, x, 5.2, 0, { seg: 14 }); sph(g, 0.12, 0xE8203A, x, 5.7, 0, { seg: 8 }); }
    return { g, top: 6.2 }; };
  B.cake2 = () => { const g = group(); // a two-storey cake house: pink and cream tiers with icing drips, candles and strawberries, windows in each tier
    cyl(g, 2.5, 2.5, 2.2, 0xFFD0E0, 0, 1.1, 0, { seg: 36 }); cyl(g, 1.7, 1.7, 1.8, 0xFFF4E0, 0, 3.1, 0, { seg: 32 }); for (const [r, y] of [[2.5, 2.2], [1.7, 4.0]]) { cyl(g, r + 0.05, r + 0.05, 0.25, 0xFFFFFF, 0, y, 0, { seg: 32 }); for (let q = 0; q < 14; q++) { const a = q / 14 * 6.28; cap(g, 0.12, 0.2 + (q % 3) * 0.15, 0xFFFFFF, Math.cos(a) * (r + 0.02), y - 0.3, Math.sin(a) * (r + 0.02)); } }
    for (let q = 0; q < 6; q++) { const a = q / 6 * 6.28; cyl(g, 0.07, 0.07, 0.6, [0xFF8AC0, 0x6FB6FF, 0xFFE36E][q % 3], Math.cos(a) * 1.1, 4.4, Math.sin(a) * 1.1); sph(g, 0.08, 0xFFC860, Math.cos(a) * 1.1, 4.78, Math.sin(a) * 1.1, { glow: 2, seg: 6 }); } sph(g, 0.35, 0xE8203A, 0, 4.4, 0, { seg: 12 });
    door(g, 0, 0, 2.5, 0.8, 1.3, 0xC85A7A); for (const a of [-0.9, 0.9]) win(g, Math.sin(a) * 2.5, 1.2, Math.cos(a) * 2.5, 0.45, 0.5, a); for (const a of [-0.5, 0.5]) win(g, Math.sin(a) * 1.7, 3.1, Math.cos(a) * 1.7, 0.4, 0.45, a); heart(g, 0, 2.95, 1.72, 0.2, 0xFF5A8A, 0.06, { glow: 0.6 }); return { g, top: 5.2 }; };
  B.tulip = () => { const g = group(); // a tulip house: a giant red tulip bud on a green stem with big leaves, a little door at the foot
    cyl(g, 0.5, 0.65, 3.4, 0x3EA84A, 0, 1.7, 0); for (const sd of [-1, 1]) sph(g, 1.3, 0x4AB856, sd * 0.9, 1.6, 0.2, { s: [0.3, 1.4, 0.6], rz: sd * 0.35, seg: 12 });
    const b = group(); b.position.y = 3.2; g.add(b); sph(b, 2.0, 0xE8203A, 0, 1.6, 0, { s: [1, 1.15, 1], seg: 24 }); for (let q = 0; q < 3; q++) { const a = q / 3 * 6.28; cone(b, 0.9, 1.6, 0xE8203A, Math.cos(a) * 0.9, 3.5, Math.sin(a) * 0.9, { seg: 10, rz: Math.cos(a) * 0.25, rx: -Math.sin(a) * 0.25 }); }
    win(b, -0.7, 1.4, 1.78, 0.4, 0.45, -0.35); win(b, 0.7, 1.4, 1.78, 0.4, 0.45, 0.35); door(g, 0, 0, 0.66, 0.5, 0.9, 0xFFE0A0); return { g, top: 8.2 }; };
  B.house67 = () => { const m = pretty(0xFFF0F4, 0xE8203A, 0xFF8AD8); plate(m.g, '67', 0, 3.75, 1.78, 1.3, 0.85, '#E8203A', '#FFFFFF', 'bold 60px Inter'); for (const x of [-2.4, 2.4]) heart(m.g, x, 3.6, 1.2, 0.3, 0xFF3A5A, 0.1, { glow: 0.8 }); return m; };
  B.tower800 = () => tower(0x7A8AE8, 28, '800', crowns.star(0xFFFFFF));
  B.snowflakeHouse = () => { const g = group(); // a snowflake house: a giant glowing snowflake standing upright with a round house in its centre
    const f = group(); f.position.y = 3.6; g.add(f); for (let q = 0; q < 6; q++) { const a = q * PI / 3; const arm = group(); arm.rotation.z = a; f.add(arm); box(arm, 0.3, 3.4, 0.25, 0xCFF0FF, 0, 1.7, 0, { glow: 0.6 });
      for (const y of [1.6, 2.6]) for (const sd of [-1, 1]) box(arm, 0.2, 0.9, 0.2, 0xCFF0FF, sd * 0.35, y + 0.25, 0, { rz: -sd * 0.8, glow: 0.6 }); }
    cyl(g, 1.4, 1.4, 1.0, 0xFFFFFF, 0, 3.6, 0, { rx: PI / 2, seg: 28 }); win(g, 0, 3.9, 0.51, 0.5, 0.5); door(g, 0, 2.7, 0.51, 0.55, 0.8, 0x6FB6FF); cyl(g, 0.6, 0.8, 0.4, 0xE8F4FF, 0, 0.2, 0, { seg: 16 }); cyl(g, 0.2, 0.25, 2.0, 0xE8F4FF, 0, 1.2, 0);
    return { g, top: 7.6 }; };
  B.castleNordic = () => { const m = castle(0xF0E8D8, 0x2E8A6A, 0x3A6AA8, 1.25); const g = m.g; // a Nordic fairy-tale castle: cream walls, green spires, a blue keep roof, frosty sparkles
    const sp = group(); g.add(sp); for (let q = 0; q < 26; q++) { const a = q * 2.4, r = 1.2 + (q % 4) * 0.6, y = 1 + (q * 0.41) % 6; const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.08), new THREE.MeshStandardMaterial({ color: 0xFFFFFF, emissive: 0xBFE6FF, emissiveIntensity: 2.4 })); s.position.set(Math.cos(a) * r, y, Math.sin(a) * r); sp.add(s); } spin(sp, 0.3); return m; };
  B.shawarma = () => { const g = group(); // a shawarma house: a giant wrap in toasted lavash, stuffed with chicken, tomatoes, cucumbers and lettuce, in a paper sleeve
    const w = group(); w.rotation.z = 0.12; g.add(w); cyl(w, 1.6, 1.4, 6.0, 0xF0D4A0, 0, 3.0, 0, { seg: 28 }); for (let q = 0; q < 10; q++) sph(w, 0.2, 0xC8964A, Math.cos(q * 2.4) * 1.55, 0.8 + q * 0.5, Math.sin(q * 2.4) * 1.55, { s: [1, 0.6, 0.3], seg: 6 });
    cyl(w, 1.5, 1.5, 0.3, 0xD8A060, 0, 6.05, 0, { seg: 24 }); for (const [x, z, c, r] of [[-0.6, 0.4, 0xE8203A, 0.35], [0.5, -0.3, 0x3EA84A, 0.4], [0.2, 0.6, 0xF4E8C8, 0.35], [-0.4, -0.5, 0xB87A4A, 0.4], [0.7, 0.5, 0x7CC84A, 0.3], [0, 0, 0xC8843A, 0.55], [-0.8, -0.2, 0x7CC84A, 0.35]]) sph(w, r, c, x, 6.35, z, { seg: 10, s: [1, 0.8, 1] }); for (let q = 0; q < 6; q++) { const a = q / 6 * 6.28; box(w, 0.5, 0.06, 0.8, 0x7CC84A, Math.cos(a) * 1.1, 6.6, Math.sin(a) * 1.1, { ry: -a, rz: 0.5 }); }
    cyl(w, 1.65, 1.5, 2.0, 0xFFFFFF, 0, 1.0, 0, { seg: 28 }); plate(w, 'ШАУРМА', 0, 1.2, 1.62, 2.2, 0.5, '#FFFFFF', '#D8263D'); door(w, 0, 2.1, 1.52, 0.7, 1.1, 0x8A5A2A, 0, -0.06); win(w, 0, 4.0, 1.48, 0.45, 0.45);
    return { g, top: 7.4 }; };
  B.aerialHoop = () => { const g = group(); // a house shaped like an aerial-gymnastics hoop: a big ring hanging from a frame, with a cosy capsule house inside and silk ribbons
    for (const sd of [-1, 1]) cyl(g, 0.1, 0.12, 7.6, 0xC9CED8, sd * 2.6, 3.8, 0, { metal: 0.5 }); cyl(g, 0.1, 0.1, 5.4, 0xC9CED8, 0, 7.6, 0, { rz: PI / 2, metal: 0.5 });
    const h = group(); h.position.y = 7.6; g.add(h); cyl(h, 0.03, 0.03, 1.0, 0x8A8E9A, 0, -0.5, 0); const r = group(); r.position.y = -3.6; h.add(r); tor(r, 2.5, 0.22, 0xFF8AC0, 0, 0, 0, { glow: 0.3 }); for (let q = 0; q < 20; q++) { const a = q / 20 * 6.28; sph(r, 0.07, 0xFFFFFF, Math.cos(a) * 2.5, Math.sin(a) * 2.5, 0.22, { glow: 2, seg: 6 }); }
    cap(r, 1.0, 1.6, 0xFFF0F6, 0, -1.4, 0, { rz: PI / 2 }); win(r, -0.6, -1.3, 1.0, 0.35, 0.35); win(r, 0.6, -1.3, 1.0, 0.35, 0.35); door(r, 0, -2.1, 1.0, 0.45, 0.6, 0xFF6FA8);
    flap(h, 'z', 0.08, 1.2, 0); for (const sd of [-1, 1]) box(g, 0.3, 6.6, 0.04, sd < 0 ? 0xC86AE8 : 0xFF5A8A, sd * 1.2, 4.1, -0.3, { rz: sd * 0.05 }); return { g, top: 8.4 }; };
  B.laughSmiley = () => { const g = group(); // a laughing smiley: a yellow ball with squeezed-shut eyes, a huge open grin and tears of joy flying off
    cyl(g, 1.6, 1.8, 0.4, 0xFFFFFF, 0, 0.2, 0, { seg: 24 }); sph(g, 2.5, 0xFFD32A, 0, 2.9, 0, { seg: 32 });
    for (const sd of [-1, 1]) tor(g, 0.38, 0.09, 0x5A3A1A, sd * 0.85, 3.6, 2.25, { arc: PI, rz: 0, rx: -0.35 }); const mo = sph(g, 1.2, 0x7A2A1A, 0, 2.35, 1.6, { half: true, s: [1, 0.8, 0.8], rx: PI, seg: 20 }); box(g, 1.9, 0.25, 0.4, 0xFFFFFF, 0, 2.3, 2.3);
    sph(g, 0.5, 0xFF7A8A, 0, 1.75, 2.15, { s: [1, 0.5, 0.5], seg: 12 }); const t = group(); t.position.y = 3.5; g.add(t); for (const sd of [-1, 1]) for (let q = 0; q < 2; q++) sph(t, 0.22 - q * 0.05, 0x6FC8FF, sd * (2.0 + q * 0.6), 0.1 - q * 0.4, 1.6, { s: [0.7, 1, 0.7], glow: 0.6, seg: 10 }); flap(t, 'z', 0.06, 6, 0);
    door(g, -1.9, 0.4, 1.6, 0.6, 1.0, 0xC89A2A, -0.8); return { g, top: 5.6 }; };
  B.goldCastleGiant = () => { const m = castle(0xFFD36E, 0xFFC83A, 0xFFB020, 1.55); m.g.traverse((o) => { if (o.isMesh && o.material && o.material.color) { const hx = o.material.color.getHex(); if (hx === 0xFFD36E || hx === 0xFFC83A || hx === 0xFFB020) o.material = new THREE.MeshStandardMaterial({ color: hx, metalness: 0.3, roughness: 0.35, emissive: 0xFFA010, emissiveIntensity: 0.18 }); } });
    const sp = group(); m.g.add(sp); for (let q = 0; q < 30; q++) { const a = q * 2.4, r = 1.0 + (q % 5) * 0.7, y = 1 + (q * 0.37) % 8; const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.1), new THREE.MeshStandardMaterial({ color: 0xFFFFFF, emissive: 0xFFF0B0, emissiveIntensity: 2.6 })); s.position.set(Math.cos(a) * r, y, Math.sin(a) * r); sp.add(s); } spin(sp, 0.35); return m; };
  B.gingerSwim = () => B.gingerBig();
  B.prettyRose = () => pretty(0xFFE4EC, 0xC86A9A, 0xFFFFFF, 0xFF6FA8);
  return B;
}
