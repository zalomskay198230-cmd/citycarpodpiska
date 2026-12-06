// THE HOUSES — every ordered house as a little 3D model. Front faces +z, base at y = 0, footprint about 5 x 5.
// Each builder returns { g, top } (top = height of the nick tag). Also the city's own buildings (school, cinema...).
export function makeModels(THREE, K) {
  const { M, box, cyl, sph, cone, tor, cap, win, door, bulbs, plate, stripeMat, face, cottage, tower, crowns, group, shape3 } = K;

  const B = {};

  // ---------- the first house: white bread for @xweizy_ (a loaf, the soft slice is the front wall) ----------
  B.whiteBread = () => { const g = group();
    const loaf = (w, h, ry) => { const s = new THREE.Shape(); s.moveTo(-w, 0); s.lineTo(w, 0); s.lineTo(w, h); s.absellipse(0, h, w, ry, 0, Math.PI, false); s.lineTo(-w, 0); return s; };
    shape3(g, loaf(2.15, 2.7, 1.5), 3.4, 0xD48A3E, 0, 0, -1.7, { bevel: 0.12 });
    shape3(g, loaf(1.92, 2.6, 1.3), 0.1, 0xFFF1D6, 0, 0.12, 1.8);
    for (let q = 0; q < 16; q++) sph(g, 0.05, 0xE8D2AC, -1.5 + ((q * 37) % 30) / 10, 0.5 + ((q * 53) % 28) / 10, 1.93);
    win(g, -1.1, 2.1, 1.94, 0.6, 0.6); win(g, 1.1, 2.1, 1.94, 0.6, 0.6); door(g, 0, 0.12, 1.94, 0.8, 1.35, 0xB8743A);
    bulbs(g, Array.from({ length: 13 }, (_, q) => { const a = Math.PI * q / 12; return [Math.cos(a) * 2.3, 2.82 + Math.sin(a) * 1.62, 1.95]; }), 0.11);
    return { g, top: 5.2 }; };

  // ---------- episode 6 ----------
  B.butterSquish = () => { const g = group(); // a squishy butter block on a blue plate, a kawaii face, a melting pat on top
    cyl(g, 2.5, 2.3, 0.3, 0x6FA8E8, 0, 0.15, 0); cyl(g, 2.1, 2.1, 0.06, 0xFFFFFF, 0, 0.31, 0);
    box(g, 3.4, 2.6, 2.8, 0xFFE27A, 0, 1.65, 0, { r: 0.4 }); sph(g, 1.1, 0xFFF3B0, 0.4, 2.95, 0.2, { s: [1.3, 0.35, 1.0] });
    sph(g, 0.35, 0xFFF3B0, 1.6, 2.6, 1.0, { s: [0.6, 1.4, 0.6] });
    face(g, 0, 1.9, 1.42, 1.0); door(g, 1.05, 0.33, 1.42, 0.6, 1.0, 0xE8A93A); win(g, -1.1, 1.0, 1.42, 0.4, 0.4);
    return { g, top: 3.6 }; };
  B.tower1000b = () => tower(0x3A7BD5, 28, '1000', crowns.heart(0x6FC2FF));
  B.breadLoaf = () => { const g = group(); // a dark rye loaf lying long, slashed crust, the cut end is the front with round windows
    const body = cyl(g, 1.7, 1.7, 4.4, 0xA8642E, 0, 1.7, 0, { rx: Math.PI / 2, seg: 32 }); body.scale.set(1.15, 1, 1);
    for (let q = 0; q < 4; q++) box(g, 2.6, 0.12, 0.2, 0xE8B070, 0, 3.32, -1.5 + q * 1.0, { ry: 0.5 });
    cyl(g, 1.58, 1.58, 0.06, 0xF6E2BC, 0, 1.7, 2.21, { rx: Math.PI / 2, seg: 32 }).scale.set(1.15, 1, 1);
    win(g, -0.7, 2.2, 2.26, 0.5, 0.5); win(g, 0.7, 2.2, 2.26, 0.5, 0.5); door(g, 0, 0.3, 2.26, 0.7, 1.1, 0x7A4420);
    return { g, top: 4.0 }; };
  B.console5 = () => { const g = group(); // a game console standing up: black core between curved white wings, a blue light, a controller
    box(g, 1.2, 5.2, 2.6, 0x1E2230, 0, 2.6, 0);
    for (const sd of [-1, 1]) { const w = box(g, 0.25, 5.6, 2.9, 0xF4F6FA, sd * 0.85, 2.8, 0); w.rotation.z = -sd * 0.08; }
    box(g, 0.08, 4.6, 0.06, 0x3AA0FF, 0, 2.8, 1.32, { glow: 2.5 });
    door(g, 0, 0.05, 1.31, 0.6, 1.1, 0x2A2E40); win(g, 0, 3.8, 1.31, 0.4, 0.4);
    const c = group(); c.position.set(1.8, 0, 2.1); g.add(c); box(c, 1.1, 0.35, 0.6, 0xF4F6FA, 0, 0.3, 0, { r: 0.15 }); for (const sd of [-1, 1]) sph(c, 0.28, 0xF4F6FA, sd * 0.55, 0.22, 0.05); for (const [x, col] of [[-0.3, 0x3AA0FF], [0.3, 0xE0394F]]) sph(c, 0.07, col, x, 0.5, 0.15, { glow: 1.5 });
    return { g, top: 6.2 }; };
  B.tower400b = () => tower(0x2FA8A0, 20, '400', crowns.heart(0xFF5A8A));
  B.block10 = () => tower(0xE9B872, 8, '10', crowns.roof(0xC8463D), 3.6);
  B.gingerMan = () => { const g = group(); const gb = 0xB8743A, ic = 0xFFFFFF; // a gingerbread man: icing, button windows, a door in the belly, a bow tie
    const P = (x, y, r, sx = 1, sy = 1) => { cyl(g, r, r, 0.9, gb, x, y, 0, { rx: Math.PI / 2, seg: 28, s: [sx, 1, sy] }); tor(g, r * 0.82, 0.06, ic, x, y, 0.46, { s: [sx, sy, 1] }); };
    P(0, 4.4, 1.05); cap(g, 1.15, 1.8, gb, 0, 2.2, 0, { s: [1, 1, 0.5] });
    for (const sd of [-1, 1]) { cap(g, 0.42, 1.4, gb, sd * 1.55, 2.95, 0, { rz: sd * 1.25, s: [1, 1, 0.75] }); cap(g, 0.45, 1.2, gb, sd * 0.7, 0.75, 0, { rz: sd * 0.25, s: [1, 1, 0.75] }); }
    for (const sd of [-1, 1]) sph(g, 0.13, 0x2A1A10, sd * 0.38, 4.6, 0.45); tor(g, 0.35, 0.05, ic, 0, 4.15, 0.46, { arc: Math.PI, rz: Math.PI });
    for (const [y, c] of [[3.0, 0xE0394F], [2.4, 0x7CE38B]]) sph(g, 0.2, c, 0, y, 0.6);
    for (const sd of [-1, 1]) cone(g, 0.28, 0.5, 0xE0394F, sd * 0.25, 3.62, 0.5, { rz: -sd * Math.PI / 2 }); sph(g, 0.14, 0xE0394F, 0, 3.62, 0.55);
    door(g, 0, 1.2, 0.6, 0.55, 0.85, 0x7A4420); win(g, -0.45, 2.0, 0.6, 0.25, 0.25); win(g, 0.45, 2.0, 0.6, 0.25, 0.25);
    return { g, top: 5.8 }; };
  B.paris = () => { const g = group(); const iron = 0x6E5A4A; // Paris: a lattice tower, a little café between its legs, a tricolour
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const l = box(g, 0.32, 6.4, 0.32, iron, x * 1.25, 3.0, z * 1.25); l.rotation.set(-z * 0.28, 0, x * 0.28); }
    box(g, 2.6, 0.3, 2.6, iron, 0, 5.6, 0); box(g, 1.4, 0.25, 1.4, iron, 0, 10.2, 0);
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const l = box(g, 0.22, 4.8, 0.22, iron, x * 0.55, 7.9, z * 0.55); l.rotation.set(-z * 0.1, 0, x * 0.1); }
    cone(g, 0.6, 5, iron, 0, 13, 0, { seg: 4 }); cyl(g, 0.05, 0.05, 1.2, iron, 0, 16, 0);
    for (let q = 0; q < 4; q++) { const y = 1 + q * 1.15; for (const z of [-1, 1]) box(g, 3.2 - q * 0.45, 0.08, 0.08, iron, 0, y, z * (1.55 - q * 0.22)); }
    const cafe = group(); cafe.position.set(0, 0, 0.1); g.add(cafe); box(cafe, 1.6, 1.3, 1.2, 0xFFF1C8, 0, 0.65, 0); box(cafe, 1.8, 0.12, 1.4, 0xC8463D, 0, 1.36, 0); win(cafe, 0, 0.75, 0.61, 0.6, 0.5);
    const f = group(); f.position.set(0.8, 16.4, 0); g.add(f); for (const [q, c] of [[0, 0x2F4AA8], [1, 0xFFFFFF], [2, 0xD8263D]]) box(f, 0.4, 0.8, 0.04, c, 0.2 + q * 0.4, 0, 0);
    bulbs(g, [[-1.3, 5.75, 1.3], [-0.65, 5.75, 1.3], [0, 5.75, 1.3], [0.65, 5.75, 1.3], [1.3, 5.75, 1.3]], 0.1);
    return { g, top: 17.4 }; };
  B.energyCan = () => { const g = group(); // a black energy-drink can with green claw marks, a silver top and tab
    cyl(g, 1.6, 1.6, 5.2, 0x1A1C22, 0, 2.6, 0, { seg: 32, metal: 0.5 }); cyl(g, 1.45, 1.6, 0.25, 0xC9CED8, 0, 5.3, 0, { seg: 32, metal: 0.8 });
    for (let q = 0; q < 3; q++) { const c = box(g, 0.18, 2.6, 0.08, 0x7CF05A, -0.45 + q * 0.45, 3.3, 1.58, { glow: 1.4 }); c.rotation.z = 0.2; }
    box(g, 0.6, 0.06, 0.35, 0xC9CED8, 0.4, 5.46, 0.3, { metal: 0.8 });
    door(g, 0, 0.0, 1.6, 0.8, 1.3, 0x3A3F4A); win(g, -0.8, 1.6, 1.42, 0.4, 0.45, -0.5); win(g, 0.8, 1.6, 1.42, 0.4, 0.45, 0.5);
    return { g, top: 6.2 }; };
  B.pointe = () => { const g = group(); const satin = 0xFFC6D3; // a ballet pointe shoe standing on its toe, ribbons wound up and tied in a bow
    const s = sph(g, 1.2, satin, 0, 2.8, 0, { s: [1.1, 2.4, 1.0] }); s.rotation.x = 0.2;
    cyl(g, 0.9, 0.9, 0.25, 0xF4A0B5, 0, 0.12, 0.1);
    tor(g, 0.9, 0.1, 0xFFE0E8, 0, 5.05, -0.1, { rx: Math.PI / 2 + 0.2, s: [1, 0.9, 1] });
    for (let q = 0; q < 4; q++) tor(g, 1.25 - Math.abs(q - 1.5) * 0.12, 0.07, 0xFF8FB0, 0, 1.7 + q * 0.75, 0, { rx: Math.PI / 2 - 0.2 + (q % 2) * 0.4 });
    for (const sd of [-1, 1]) sph(g, 0.3, 0xFF8FB0, sd * 0.4, 4.4, 1.0, { s: [1.4, 0.8, 0.6] }); sph(g, 0.15, 0xFF8FB0, 0, 4.4, 1.05);
    door(g, 0, 0.2, 1.1, 0.6, 1.0, 0xE07AAE); win(g, 0, 2.6, 1.25, 0.4, 0.4);
    return { g, top: 6.0 }; };
  B.tower100000 = () => tower(0x7A4ACF, 46, '100000', crowns.star(0xFFD36E));
  B.whiteBlackRoof = () => cottage(0xFFFFFF, 0x2A2A33, { door: 0x2A2A33, flowers: 0xE0394F });
  B.tower10000b = () => tower(0x2FA87A, 36, '10000', crowns.star(0xFFFFFF));
  B.stadium7 = () => { const g = group(); // a little football stadium: red stands round a green pitch, floodlights, a scoreboard with 7
    box(g, 4.6, 0.12, 3.2, 0x4EA84E, 0, 0.06, 0); for (let q = 0; q < 5; q++) box(g, 0.92, 0.01, 3.2, q % 2 ? 0x5CB85C : 0x46A046, -1.84 + q * 0.92, 0.13, 0);
    box(g, 0.06, 0.02, 3.0, 0xFFFFFF, 0, 0.14, 0); tor(g, 0.5, 0.03, 0xFFFFFF, 0, 0.14, 0, { rx: Math.PI / 2 });
    for (const sd of [-1, 1]) { const st = box(g, 4.8, 1.2, 0.8, 0xC8263D, 0, 0.6, sd * 2.0); st.rotation.x = sd * 0.35; const s2 = box(g, 0.8, 1.2, 3.6, 0xC8263D, sd * 2.7, 0.6, 0); s2.rotation.z = -sd * 0.35; }
    for (const [x, z] of [[-2.6, -2], [2.6, -2], [-2.6, 2], [2.6, 2]]) { cyl(g, 0.06, 0.06, 3.4, 0x8A96AA, x, 1.7, z); box(g, 0.6, 0.35, 0.15, 0xFFF6D8, x, 3.5, z, { glow: 2.5 }); }
    const sb = group(); sb.position.set(0, 0, -2.6); g.add(sb); cyl(sb, 0.08, 0.08, 2.4, 0x2A2E40, -0.8, 1.2, 0); cyl(sb, 0.08, 0.08, 2.4, 0x2A2E40, 0.8, 1.2, 0); plate(sb, '7', 0, 2.6, 0.06, 2.0, 1.1, '#1A1D44', '#FFD36E', 'bold 110px Inter');
    sph(g, 0.15, 0xFFFFFF, 0.6, 0.3, 0.4);
    return { g, top: 4.4 }; };
  B.kaaba = () => { const g = group(); // the Kaaba: a black cube, a golden band and door, on a white marble square with lamps
    cyl(g, 2.6, 2.6, 0.12, 0xFFFFFF, 0, 0.06, 0, { seg: 4, ry: Math.PI / 4 });
    box(g, 2.6, 2.8, 2.6, 0x1E1E24, 0, 1.52, 0); box(g, 2.64, 0.3, 2.64, 0xD8A93A, 0, 2.3, 0, { metal: 0.5 });
    box(g, 0.7, 1.3, 0.06, 0xD8A93A, 0.5, 0.9, 1.31, { metal: 0.5 });
    for (const [x, z] of [[-2.2, 2.2], [2.2, 2.2], [-2.2, -2.2], [2.2, -2.2]]) { cyl(g, 0.05, 0.05, 1.6, 0x8A8E9A, x, 0.8, z); sph(g, 0.16, 0xFFE7A8, x, 1.7, z, { glow: 2.5 }); }
    return { g, top: 3.6 }; };
  B.firTurquoise = () => { const g = group(); // a huge turquoise fir: five tiers, snow on every edge, silver baubles, a star
    cyl(g, 0.4, 0.5, 1.0, 0x7A4E2A, 0, 0.5, 0);
    for (let q = 0; q < 5; q++) { const r = 2.4 - q * 0.42, y = 1.3 + q * 1.15; cone(g, r, 1.9, 0x2FB8B0, 0, y + 0.95, 0, { seg: 10, flat: true }); cone(g, r * 0.55, 0.6, 0xFFFFFF, 0, y + 1.6, 0, { seg: 10 }); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28 + q; sph(g, 0.14, 0xDDE3EE, Math.cos(a) * r * 0.85, y + 0.25, Math.sin(a) * r * 0.85, { metal: 0.9 }); } }
    crowns.star(0xFFD36E)(g, 7.9); door(g, 0, 0, 0.42, 0.45, 0.8, 0x5A3A28);
    return { g, top: 9.2 }; };
  B.stoneTower = () => { const g = group(); // a round stone tower: a spiral of windows, a violet cone roof and a flag
    cyl(g, 1.5, 1.7, 7, 0xA8A8B0, 0, 3.5, 0, { seg: 20, flat: true });
    for (let q = 0; q < 18; q++) { const a = q * 0.75, y = 0.6 + q * 0.36; const s = box(g, 0.5, 0.25, 0.1, 0x8A8A94, Math.sin(a) * 1.62, y, Math.cos(a) * 1.62); s.rotation.y = a; }
    for (let q = 0; q < 5; q++) { const a = q * 1.1 - 0.3, y = 1.8 + q * 1.1; win(g, Math.sin(a) * 1.6, y, Math.cos(a) * 1.6, 0.35, 0.5, a); }
    cone(g, 2.0, 2.8, 0x8E6FD8, 0, 8.4, 0, { seg: 20 }); cyl(g, 0.04, 0.04, 1.2, 0x2A2E40, 0, 10.3, 0); box(g, 0.7, 0.4, 0.03, 0xE0394F, 0.35, 10.6, 0);
    door(g, 0, 0, 1.62, 0.7, 1.2, 0x5A3A28);
    return { g, top: 11.2 }; };
  B.f1car = () => { const g = group(); // a Formula 1 car-house: long red body, wings, fat tyres, a cockpit window
    box(g, 1.5, 0.9, 4.8, 0xD81B2D, 0, 0.75, 0, { r: 0.3 }); box(g, 1.0, 0.6, 1.6, 0xD81B2D, 0, 1.4, -0.3, { r: 0.25 });
    box(g, 2.8, 0.12, 0.6, 0x1A1D22, 0, 0.35, 2.5); box(g, 2.4, 0.12, 0.6, 0x1A1D22, 0, 2.0, -2.3); for (const sd of [-1, 1]) box(g, 0.08, 0.8, 0.6, 0x1A1D22, sd * 1.1, 1.6, -2.3);
    for (const [x, z] of [[-1.15, 1.5], [1.15, 1.5], [-1.15, -1.6], [1.15, -1.6]]) cyl(g, 0.55, 0.55, 0.55, 0x1A1A1A, x, 0.55, z, { rz: Math.PI / 2, seg: 18 });
    box(g, 0.8, 0.35, 0.7, 0x2A3A5A, 0, 1.25, 0.6, { metal: 0.4 }); plate(g, '1', 0, 1.0, 2.41, 0.6, 0.45, '#FFFFFF', '#D81B2D', 'bold 48px Inter');
    win(g, 0.76, 0.85, -0.6, 0.4, 0.35, Math.PI / 2); door(g, -0.76, 0.3, -0.6, 0.5, 0.75, 0x8A1020, -Math.PI / 2);
    return { g, top: 2.9 }; };
  B.soccerBall = () => { const g = group(); // a giant football: white with black patches, windows, a door at the bottom
    const r = 2.3; sph(g, r, 0xFFFFFF, 0, r, 0, { seg: 32 });
    const ico = new THREE.IcosahedronGeometry(1, 0).attributes.position; const seen = new Set();
    for (let i = 0; i < ico.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(ico, i).normalize(); const k = v.toArray().map((n) => n.toFixed(2)).join(); if (seen.has(k)) continue; seen.add(k); const p = sph(g, 0.62, 0x1A1A22, v.x * (r - 0.42), r + v.y * (r - 0.42), v.z * (r - 0.42), { s: [1, 1, 0.5], seg: 5 }); p.lookAt(v.x * 9, r + v.y * 9, v.z * 9); }
    win(g, -1.0, 2.9, 2.0, 0.45, 0.45, -0.4); win(g, 1.0, 2.9, 2.0, 0.45, 0.45, 0.4); door(g, 0, 0.05, 2.05, 0.75, 1.15, 0x2A2E40);
    return { g, top: 5.2 }; };
  B.mushroom = () => { const g = group(); // the mushroom house: a brown cap, a cream stem with a round door, a ladder, clover
    cyl(g, 1.3, 1.6, 3.2, 0xFFF1DC, 0, 1.6, 0, { seg: 24 });
    sph(g, 2.6, 0x9A5A2A, 0, 3.1, 0, { s: [1, 0.62, 1], half: true }); cyl(g, 2.6, 2.6, 0.15, 0xE8D2B0, 0, 3.1, 0, { seg: 32 });
    for (let q = 0; q < 7; q++) { const a = q * 0.9; sph(g, 0.22, 0xF4E1C0, Math.cos(a) * 1.7, 4.2 + (q % 2) * 0.2, Math.sin(a) * 1.7, { s: [1, 0.4, 1] }); }
    cyl(g, 0.55, 0.55, 0.08, 0x8A5A34, 0, 0.75, 1.5, { rx: Math.PI / 2, seg: 20 }); sph(g, 0.06, 0xFFD36E, 0.3, 0.75, 1.56);
    win(g, -0.9, 2.2, 1.25, 0.4, 0.4, -0.6); const L = group(); L.position.set(1.6, 0, 1.2); L.rotation.z = 0.25; g.add(L); for (const sd of [-1, 1]) box(L, 0.08, 3.2, 0.08, 0x8A5A34, sd * 0.3, 1.6, 0); for (let q = 0; q < 6; q++) box(L, 0.6, 0.06, 0.06, 0x8A5A34, 0, 0.3 + q * 0.5, 0);
    for (const [x, z] of [[-1.8, 1.8], [-2.2, 1.0]]) for (let q = 0; q < 3; q++) sph(g, 0.2, 0x3E9A4E, x + Math.cos(q * 2.1) * 0.18, 0.3, z + Math.sin(q * 2.1) * 0.18, { s: [1, 0.4, 1] });
    return { g, top: 5.1 }; };
  B.muscleCar = () => { const g = group(); // a black muscle car-house: long hood with a scoop, red stripes, fat wheels, headlights
    box(g, 2.2, 1.0, 4.8, 0x15161A, 0, 0.9, 0, { r: 0.2, metal: 0.4 }); box(g, 1.9, 0.8, 2.0, 0x15161A, 0, 1.75, -0.5, { r: 0.2, metal: 0.4 });
    box(g, 1.92, 0.6, 2.02, 0x2A3A5A, 0, 1.8, -0.5, { metal: 0.3 }); for (const sd of [-0.3, 0.3]) box(g, 0.25, 0.02, 4.82, 0xD81B2D, sd, 1.41, 0);
    box(g, 0.7, 0.25, 0.9, 0x15161A, 0, 1.5, 1.4);
    for (const [x, z] of [[-1.1, 1.6], [1.1, 1.6], [-1.1, -1.6], [1.1, -1.6]]) cyl(g, 0.6, 0.6, 0.5, 0x1A1A1A, x, 0.6, z, { rz: Math.PI / 2, seg: 18 });
    for (const sd of [-0.75, 0.75]) box(g, 0.4, 0.2, 0.05, 0xFFF6D8, sd, 1.0, 2.41, { glow: 3 });
    door(g, 1.11, 0.5, -0.4, 0.8, 1.1, 0x2A2A30, Math.PI / 2);
    return { g, top: 3.0 }; };
  B.swampHouse = () => { const g = group(); // a swamp house: a hollow stump on a green bog, a round door, cattails, a sign
    cyl(g, 2.7, 2.7, 0.08, 0x5A8A3A, 0, 0.04, 0, { seg: 28 });
    cyl(g, 1.7, 2.0, 3.6, 0x7A5230, 0, 1.8, 0, { seg: 14, flat: true }); cyl(g, 1.5, 1.5, 0.1, 0xC89A60, 0, 3.62, 0, { seg: 14 });
    for (let q = 0; q < 5; q++) { const a = q * 1.3; const r = box(g, 0.4, 0.5, 1.2, 0x6A4424, Math.cos(a) * 2.0, 0.2, Math.sin(a) * 2.0); r.rotation.y = -a; }
    cyl(g, 0.6, 0.6, 0.1, 0x9A6A3A, 0, 0.8, 1.85, { rx: Math.PI / 2, seg: 20 }); win(g, 0.9, 2.4, 1.6, 0.4, 0.4, 0.5);
    for (const [x, z] of [[-2.2, 1.5], [-2.0, 1.9], [2.2, 1.6]]) { cyl(g, 0.03, 0.03, 1.6, 0x3E7A2A, x, 0.8, z); cap(g, 0.08, 0.3, 0x6A3A1A, x, 1.6, z); }
    const sg = group(); sg.position.set(1.8, 0, 2.2); g.add(sg); cyl(sg, 0.05, 0.05, 1.2, 0x6A4424, 0, 0.6, 0); plate(sg, 'БОЛОТО', 0, 1.25, 0.05, 1.4, 0.4, '#7A5230', '#FFE7A8', 'bold 36px Caveat');
    return { g, top: 4.6 }; };
  B.shawarmaHeart = () => { const g = group(); // a shawarma house: a big wrapped roll with filling on top, a pink heart sign on a pole
    cyl(g, 1.6, 1.4, 4.6, 0xE8C88A, 0, 2.3, 0, { seg: 24 }); cyl(g, 1.65, 1.45, 2.4, 0xFFFFFF, 0, 1.2, 0, { seg: 24 });
    for (let q = 0; q < 12; q++) { const a = q * 0.55, r = 0.5 + (q % 3) * 0.35; sph(g, 0.3, [0x5CB85C, 0xE0394F, 0xC8843A][q % 3], Math.cos(a) * r, 4.65, Math.sin(a) * r, { s: [1, 0.6, 1] }); }
    door(g, 0, 0.0, 1.62, 0.75, 1.2, 0xC8843A); win(g, 0, 3.3, 1.5, 0.45, 0.45);
    const p = group(); p.position.set(2.0, 0, 1.2); g.add(p); cyl(p, 0.06, 0.06, 3.6, 0x2A2E40, 0, 1.8, 0); K.heart(p, 0, 4.0, 0, 0.8, 0xFF5A8A, 1.2);
    return { g, top: 5.4 }; };
  B.diamond15 = () => { const g = tower(0x9CC8F0, 12, '15', (g2, y) => { const d = group(); d.position.y = y + 1.6; g2.add(d); const m = new THREE.MeshStandardMaterial({ color: 0xBFEFFF, metalness: 0.3, roughness: 0.05, emissive: 0x6FC8FF, emissiveIntensity: 0.5, flatShading: true });
    const top = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.6, 0.7, 8), m); top.position.y = 0.35; d.add(top); const bot = new THREE.Mesh(new THREE.ConeGeometry(1.6, 1.8, 8), m); bot.rotation.x = Math.PI; bot.position.y = -0.9; d.add(bot); K.spin(d, 0.6); }, 3.2); g.top += 2.8; return g; };
  B.catGrey = () => K.cat(0x9AA0AE, 0xE4E7EE, 1.0, 0x7A8090);
  B.car3 = () => { const g = group(); // a car three storeys tall: a big rounded blue body with three rows of windows
    box(g, 3.6, 5.4, 4.6, 0x3A7BD5, 0, 3.1, 0, { r: 0.9 });
    for (let r = 0; r < 3; r++) for (const x of [-1.0, 0, 1.0]) win(g, x, 1.7 + r * 1.5, 2.31, 0.55, 0.6);
    for (const [x, z] of [[-1.85, 1.5], [1.85, 1.5], [-1.85, -1.5], [1.85, -1.5]]) cyl(g, 0.75, 0.75, 0.5, 0x1A1A1A, x, 0.75, z, { rz: Math.PI / 2, seg: 18 });
    for (const sd of [-1.2, 1.2]) box(g, 0.6, 0.3, 0.05, 0xFFF6D8, sd, 1.0, 2.31, { glow: 3 }); door(g, 0, 0.45, 2.31, 0.7, 1.0, 0x1E4A8A);
    return { g, top: 6.4 }; };
  B.washer = () => { const g = group(); // a washing machine: white box, a round porthole with foamy blue water turning, knobs
    box(g, 3.4, 3.8, 3.0, 0xF4F6FA, 0, 1.9, 0, { r: 0.2 }); box(g, 3.2, 0.6, 0.05, 0xDDE3EE, 0, 3.4, 1.51);
    for (const x of [-1.1, -0.5, 1.2]) cyl(g, 0.15, 0.15, 0.12, 0x8A96AA, x, 3.4, 1.56, { rx: Math.PI / 2 });
    tor(g, 1.1, 0.16, 0xC9CED8, 0, 1.75, 1.52, { metal: 0.6 }); const w = cyl(g, 1.0, 1.0, 0.06, 0x6FB6FF, 0, 1.75, 1.5, { rx: Math.PI / 2, seg: 28, glow: 0.4 });
    const foam = group(); foam.position.set(0, 1.75, 1.55); g.add(foam); for (let q = 0; q < 8; q++) { const a = q * 0.8; sph(foam, 0.16 + (q % 3) * 0.05, 0xFFFFFF, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0); } K.spin(foam, 2.5, 'z');
    door(g, 1.7, 0.0, 0.6, 0.6, 1.1, 0x8A96AA, Math.PI / 2);
    return { g, top: 4.4 }; };
  B.heartKitty = () => { const g = group(); // a big red heart house with a little kitten sitting on top
    K.heart(g, 0, 2.3, 0, 2.4, 0xE0263D, 1.6); win(g, -0.8, 2.6, 0.82, 0.45, 0.45); win(g, 0.8, 2.6, 0.82, 0.45, 0.45); door(g, 0, 0.55, 0.82, 0.7, 1.1, 0x8A1020);
    const k = K.cat(0xF2A65A, 0xFFF1DC, 0.4, 0xD9803A).g; k.position.set(0.9, 4.0, 0); g.add(k);
    return { g, top: 6.4 }; };
  B.phone = () => { const g = group(); // a smartphone house standing upright: the screen is the front, full of glowing app icons
    box(g, 3.0, 6.0, 0.6, 0x1E2230, 0, 3.0, 0, { r: 0.35 }); box(g, 2.7, 5.4, 0.04, 0x2A3A6A, 0, 3.1, 0.31, { glow: 0.4 });
    const cols = [0xFF5A6E, 0xFFD36E, 0x7CE38B, 0x6FB6FF, 0xFF8AD8, 0xB48AF2, 0x5AD8C0, 0xFF8A1E];
    for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) box(g, 0.55, 0.55, 0.04, cols[(r * 3 + c) % 8], -0.8 + c * 0.8, 5.1 - r * 0.8, 0.34, { glow: 1.0, r: 0.1 });
    box(g, 0.7, 0.12, 0.04, 0x1E2230, 0, 5.62, 0.34); door(g, 0, 0.25, 0.35, 0.7, 0.75, 0x3A3F55);
    box(g, 2.2, 0.25, 1.4, 0x2A2E40, 0, 0.12, 0.2);
    return { g, top: 6.8 }; };
  B.candyVan = () => { const g = group(); // a house on wheels selling candy canes: a cream camper, a striped awning, a jar of canes
    box(g, 4.4, 2.6, 2.4, 0xFFF1D6, 0, 1.75, 0, { r: 0.35 }); box(g, 4.42, 0.3, 2.42, 0xE0394F, 0, 1.2, 0);
    for (const [x, z] of [[-1.4, 1.2], [1.4, 1.2], [-1.4, -1.2], [1.4, -1.2]]) cyl(g, 0.5, 0.5, 0.3, 0x2A2A2A, x, 0.5, z, { rz: Math.PI / 2, seg: 16 });
    win(g, -0.6, 2.2, 1.21, 1.4, 0.8); door(g, 1.3, 0.55, 1.21, 0.7, 1.4, 0xC8463D);
    for (let q = 0; q < 7; q++) { const s = box(g, 0.6, 0.06, 0.9, q % 2 ? 0xFFFFFF : 0xE0394F, -1.9 + q * 0.6, 3.0, 1.55); s.rotation.x = 0.4; }
    cyl(g, 0.45, 0.45, 0.9, 0xBFE3FF, -1.6, 3.55, 0, { transparent: 0.5 }); for (let q = 0; q < 3; q++) K.cane(g, -1.75 + q * 0.15, 3.3, 0, 0.35);
    return { g, top: 4.6 }; };
  B.kitten = () => K.cat(0xF2A65A, 0xFFF1DC, 0.72, 0xD9803A);
  B.tower1000c = () => tower(0xFF8A5A, 28, '1000', crowns.star(0xFFD36E));
  B.castleYellow = () => { const g = group(); // a yellow castle with red cone towers, and a small snowman at the gate
    box(g, 3.6, 2.6, 2.8, 0xFFD94A, 0, 1.3, 0); for (let q = 0; q < 6; q++) box(g, 0.45, 0.45, 0.45, 0xFFD94A, -1.5 + q * 0.6, 2.82, 1.2);
    for (const [x, z] of [[-1.9, 1.5], [1.9, 1.5], [-1.9, -1.5], [1.9, -1.5]]) { cyl(g, 0.6, 0.65, 3.8, 0xFFE27A, x, 1.9, z, { seg: 14 }); cone(g, 0.8, 1.5, x > 0 ? 0xD8263D : 0x3A6AD8, x, 4.55, z, { seg: 14 }); win(g, x, 2.6, z + 0.62, 0.3, 0.45); }
    cyl(g, 0.55, 0.55, 0.1, 0x8A5A34, 0, 0.55, 1.42, { rx: Math.PI / 2, s: [1, 1, 1.6] }); win(g, -0.9, 1.6, 1.41, 0.4, 0.5); win(g, 0.9, 1.6, 1.41, 0.4, 0.5);
    const s = group(); s.position.set(1.0, 0, 2.3); g.add(s); sph(s, 0.45, 0xFFFFFF, 0, 0.45, 0); sph(s, 0.33, 0xFFFFFF, 0, 1.1, 0); sph(s, 0.24, 0xFFFFFF, 0, 1.6, 0); cone(s, 0.06, 0.3, 0xFF8A1E, 0, 1.6, 0.3, { rx: Math.PI / 2 }); cyl(s, 0.22, 0.22, 0.25, 0x2A2E40, 0, 1.9, 0);
    return { g, top: 5.6 }; };
  B.mecca = () => { const g = group(); // the Great Mosque in miniature: a white arcade round the Kaaba, four tall minarets
    box(g, 5.0, 0.1, 5.0, 0xFFFFFF, 0, 0.05, 0);
    for (const [w, d, x, z] of [[5, 0.4, 0, 2.3], [5, 0.4, 0, -2.3], [0.4, 5, 2.3, 0], [0.4, 5, -2.3, 0]]) { box(g, w, 1.2, d, 0xF4F0E6, x, 0.6, z); for (let q = 0; q < 6; q++) { const t = -2 + q * 0.8; const a = box(g, 0.45, 0.6, 0.06, 0xC8B89A, w > 1 ? t : x + (x > 0 ? -0.21 : 0.21), 0.45, w > 1 ? z + (z > 0 ? -0.21 : 0.21) : t); if (w <= 1) a.rotation.y = Math.PI / 2; } }
    box(g, 1.4, 1.5, 1.4, 0x1E1E24, 0, 0.85, 0); box(g, 1.42, 0.16, 1.42, 0xD8A93A, 0, 1.3, 0, { metal: 0.5 });
    for (const [x, z] of [[-2.3, -2.3], [2.3, -2.3], [-2.3, 2.3], [2.3, 2.3]]) { cyl(g, 0.22, 0.28, 5.2, 0xF4F0E6, x, 2.6, z, { seg: 12 }); cyl(g, 0.36, 0.36, 0.2, 0xF4F0E6, x, 3.6, z, { seg: 12 }); cone(g, 0.24, 0.8, 0x3E9A6A, x, 5.6, z, { seg: 12 }); sph(g, 0.08, 0xFFD36E, x, 6.1, z, { glow: 1 }); }
    return { g, top: 6.6 }; };
  B.reindeer = () => { const g = group(); // a New Year reindeer: brown body, big antlers with fairy lights, a glowing red nose
    cap(g, 1.2, 2.2, 0x9A6A3A, 0, 2.0, 0, { rx: Math.PI / 2 }); for (const [x, z] of [[-0.6, 1.0], [0.6, 1.0], [-0.6, -1.0], [0.6, -1.0]]) cap(g, 0.25, 1.0, 0x7A4E2A, x, 0.7, z);
    sph(g, 0.85, 0x9A6A3A, 0, 3.6, 1.6); sph(g, 0.5, 0xE8C8A0, 0, 3.3, 2.3); sph(g, 0.24, 0xE0203D, 0, 3.45, 2.75, { glow: 2.5 });
    for (const sd of [-1, 1]) { sph(g, 0.12, 0x1A1A1A, sd * 0.35, 3.85, 2.3); const a = group(); a.position.set(sd * 0.5, 4.3, 1.5); a.rotation.z = -sd * 0.5; g.add(a); cyl(a, 0.08, 0.1, 1.6, 0x6A4424, 0, 0.8, 0); cyl(a, 0.07, 0.08, 0.8, 0x6A4424, sd * 0.3, 1.0, 0, { rz: -sd * 0.9 }); cyl(a, 0.07, 0.08, 0.7, 0x6A4424, -sd * 0.25, 1.4, 0, { rz: sd * 0.8 }); bulbs(a, [[0, 1.6, 0.1], [sd * 0.6, 1.25, 0.1], [-sd * 0.5, 1.65, 0.1], [0, 0.9, 0.1]], 0.09); }
    door(g, 1.21, 1.3, 0, 0.6, 0.9, 0x5A3A28, Math.PI / 2); win(g, -1.21, 2.0, 0, 0.4, 0.4, -Math.PI / 2);
    return { g, top: 6.4 }; };
  B.chickFreckles = () => { const g = group(); // a round yellow chick with freckles on its cheeks
    sph(g, 2.1, 0xFFD94A, 0, 2.1, 0); for (const sd of [-1, 1]) sph(g, 0.8, 0xFFC830, sd * 2.0, 2.0, 0, { s: [0.4, 1, 0.8] });
    cone(g, 0.3, 0.6, 0xFF8A1E, 0, 2.5, 2.3, { rx: Math.PI / 2 }); for (const sd of [-1, 1]) { sph(g, 0.2, 0x1A1A1A, sd * 0.65, 2.95, 1.85); for (let q = 0; q < 3; q++) sph(g, 0.06, 0xC8843A, sd * (1.0 + (q % 2) * 0.2), 2.4 + q * 0.12, 1.78); }
    for (let q = 0; q < 3; q++) cone(g, 0.12, 0.6, 0xFFC830, -0.15 + q * 0.15, 4.4, 0, { rz: (q - 1) * 0.4 });
    door(g, 0, 0.15, 2.0, 0.7, 1.05, 0xE8A93A);
    return { g, top: 5.0 }; };
  B.cupcake = () => { const g = group(); // a cupcake: a striped paper case, a swirl of pink cream, a cherry
    cyl(g, 2.1, 1.6, 2.4, 0xFFFFFF, 0, 1.2, 0, { seg: 24, map: stripeMat(0xFF9EC4, 0xFFFFFF, 12) });
    for (let q = 0; q < 4; q++) tor(g, 1.9 - q * 0.42, 0.45 - q * 0.05, 0xFFB3D1, 0, 2.55 + q * 0.62, 0, { rx: Math.PI / 2 });
    sph(g, 0.4, 0xFFB3D1, 0, 4.85, 0); sph(g, 0.4, 0xE0203D, 0, 5.4, 0); cyl(g, 0.03, 0.03, 0.6, 0x3E8A3E, 0.1, 5.9, 0, { rz: -0.3 });
    door(g, 0, 0.05, 1.9, 0.7, 1.15, 0xE07AAE); win(g, -1.1, 1.4, 1.6, 0.35, 0.4, -0.6); win(g, 1.1, 1.4, 1.6, 0.35, 0.4, 0.6);
    bulbs(g, Array.from({ length: 12 }, (_, q) => { const a = q / 12 * 6.28; return [Math.cos(a) * 2.15, 2.35, Math.sin(a) * 2.15]; }), 0.09);
    return { g, top: 6.4 }; };
  B.tower100b = () => tower(0x8E6FD8, 14, '100', crowns.snow());
  B.chickEgg = () => { const g = group(); // a fluffy chick just hatched: head and wings peeking out of a big cracked egg
    sph(g, 2.0, 0xFFF8EC, 0, 2.2, 0, { s: [1, 1.2, 1] });
    for (let q = 0; q < 10; q++) { const a = q / 10 * 6.28; cone(g, 0.35, 0.6, 0xFFF8EC, Math.cos(a) * 1.85, 3.5, Math.sin(a) * 1.85, { seg: 4 }); }
    sph(g, 1.25, 0xFFE14A, 0, 4.1, 0); cone(g, 0.22, 0.45, 0xFF8A1E, 0, 4.05, 1.3, { rx: Math.PI / 2 }); for (const sd of [-1, 1]) { sph(g, 0.15, 0x1A1A1A, sd * 0.45, 4.4, 1.05); sph(g, 0.5, 0xFFE14A, sd * 1.4, 3.7, 0.2, { s: [0.5, 1, 0.8] }); }
    cone(g, 0.15, 0.5, 0xFFE14A, 0, 5.45, 0); door(g, 0, 0.3, 1.97, 0.7, 1.0, 0xE8A93A);
    return { g, top: 6.0 }; };
  B.candyCane = () => { const g = group(); K.cane(g, 0, 0, 0, 3.2); // a tall red-and-white striped candy cane with a green bow
    for (const sd of [-1, 1]) sph(g, 0.35, 0x3E9A4E, sd * 0.4, 4.2, 0.35, { s: [1.4, 0.8, 0.6] }); sph(g, 0.18, 0x3E9A4E, 0, 4.2, 0.4);
    door(g, 0, 0, 0.36, 0.45, 0.85, 0x8A1020);
    return { g, top: 8.6 }; };
  B.darkFortress = () => { const g = group(); const st = 0x2A2630; // a huge black fortress: jagged walls, a spiked tower, a fiery window between two horns
    box(g, 4.8, 2.4, 3.6, st, 0, 1.2, 0, { flat: true }); for (let q = 0; q < 8; q++) cone(g, 0.3, 0.8, st, -2.1 + q * 0.6, 2.8, 1.7, { seg: 4 });
    cyl(g, 0.9, 1.3, 9, st, 0, 4.5, -0.4, { seg: 6, flat: true }); cone(g, 1.0, 2.2, st, 0, 10.1, -0.4, { seg: 6 });
    for (const sd of [-1, 1]) { const h = cone(g, 0.3, 2.4, st, sd * 0.9, 10.2, -0.4, { seg: 6 }); h.rotation.z = -sd * 0.5; }
    sph(g, 0.4, 0xFF6A1E, 0, 9.0, 0.55, { glow: 3, s: [1.2, 0.6, 0.4] });
    for (const x of [-1.5, 1.5]) box(g, 0.3, 0.5, 0.05, 0xFF8A3A, x, 1.6, 1.81, { glow: 2 }); door(g, 0, 0, 1.81, 0.9, 1.4, 0x4A2010);
    return { g, top: 11.6 }; };
  B.grocery = () => { const g = group(); // a grocery shop: a big window, a green-and-white awning, crates of fruit, a ПРОДУКТЫ sign
    box(g, 4.2, 3.0, 3.0, 0xFFF1D6, 0, 1.5, 0); box(g, 4.4, 0.25, 3.2, 0xFFFFFF, 0, 3.1, 0);
    win(g, -0.8, 1.2, 1.51, 1.9, 1.2); door(g, 1.3, 0, 1.51, 0.8, 1.6, 0x2F7A3A);
    for (let q = 0; q < 7; q++) { const s = box(g, 0.6, 0.06, 0.9, q % 2 ? 0xFFFFFF : 0x2F9A4A, -1.8 + q * 0.6, 2.25, 1.85); s.rotation.x = 0.4; }
    plate(g, 'ПРОДУКТЫ', 0, 2.75, 1.52, 2.8, 0.5, '#2F7A3A', '#FFFFFF', 'bold 40px Inter');
    for (const [x, c] of [[-1.6, 0xE0394F], [-0.6, 0xFF8A1E], [0.4, 0x7CE38B]]) { box(g, 0.8, 0.35, 0.6, 0xC8944A, x, 0.18, 2.0); for (let q = 0; q < 4; q++) sph(g, 0.14, c, x - 0.22 + (q % 2) * 0.44, 0.45, 1.88 + Math.floor(q / 2) * 0.25); }
    return { g, top: 4.0 }; };
  B.needle = () => { const g = group(); const gl = 0xC8D6E8; // a 1000-storey needle: stepped glass tiers tapering into a spire (the tallest in town)
    const tiers = [[0, 14, 1.6], [14, 26, 1.3], [26, 37, 1.0], [37, 46, 0.75], [46, 52, 0.5]];
    tiers.forEach(([y0, y1, r], q) => { cyl(g, r * 0.9, r, y1 - y0, q % 2 ? 0xB8C8DE : gl, 0, (y0 + y1) / 2, 0, { seg: 6, metal: 0.6, rough: 0.25 }); K.windowsRing(g, r, y0, y1, 6); });
    cyl(g, 0.05, 0.3, 7, 0xDDE3EE, 0, 55.5, 0, { metal: 0.8 }); sph(g, 0.25, 0xFF5A5A, 0, 59.1, 0, { glow: 3 });
    plate(g, '1000', 0, 12.5, 1.62, 1.6, 0.6, '#1A1D44', '#FFD36E', 'bold 46px Inter'); door(g, 0, 0, 1.55, 0.8, 1.3, 0x3A4258);
    return { g, top: 60 }; };
  B.nugget = () => { const g = group(); // a golden chicken nugget house with a little cup of sauce beside it
    const n = sph(g, 2.0, 0xE8A93A, -0.2, 1.5, 0, { s: [1.25, 0.8, 1.0], seg: 10, flat: true }); n.rotation.y = 0.3;
    for (let q = 0; q < 14; q++) { const a = q * 0.9; sph(g, 0.16, 0xC8843A, -0.2 + Math.cos(a) * 1.6, 1.5 + Math.sin(q) * 0.9, Math.sin(a) * 1.4, { flat: true, seg: 4 }); }
    door(g, -0.2, 0.3, 1.95, 0.7, 1.0, 0x8A5226); win(g, -1.3, 1.8, 1.55, 0.4, 0.4, -0.4); win(g, 0.9, 1.8, 1.6, 0.4, 0.4, 0.4);
    cyl(g, 0.6, 0.5, 0.7, 0xFFFFFF, 2.0, 0.35, 1.3); cyl(g, 0.52, 0.52, 0.05, 0xD8263D, 2.0, 0.7, 1.3);
    return { g, top: 3.6 }; };
  B.chickenBucket = () => { const g = group(); // a big red-and-white striped bucket of chicken, drumsticks out of the top
    cyl(g, 2.2, 1.7, 4.0, 0xFFFFFF, 0, 2.0, 0, { seg: 28, map: stripeMat(0xD81B2D, 0xFFFFFF, 10) });
    for (let q = 0; q < 7; q++) { const a = q / 7 * 6.28; const d = group(); d.position.set(Math.cos(a) * 1.1, 4.2, Math.sin(a) * 1.1); d.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5); g.add(d); sph(d, 0.55, 0xC8843A, 0, 0.3, 0, { s: [1, 1.3, 1], seg: 8, flat: true }); cyl(d, 0.1, 0.1, 0.6, 0xFFF1DC, 0, -0.3, 0); }
    door(g, 0, 0.05, 1.95, 0.8, 1.3, 0x8A1020); win(g, 0, 2.6, 2.05, 0.5, 0.45);
    return { g, top: 6.0 }; };
  B.footballField = () => { const g = group(); // a football pitch: striped green, two goals with nets, a little clubhouse, a ball
    box(g, 5.0, 0.1, 3.6, 0x4EA84E, 0, 0.05, 0.4); for (let q = 0; q < 6; q++) box(g, 0.83, 0.01, 3.6, q % 2 ? 0x5CB85C : 0x46A046, -2.1 + q * 0.83, 0.11, 0.4);
    box(g, 0.05, 0.02, 3.5, 0xFFFFFF, 0, 0.12, 0.4); tor(g, 0.5, 0.03, 0xFFFFFF, 0, 0.12, 0.4, { rx: Math.PI / 2 });
    for (const sd of [-1, 1]) { const go = group(); go.position.set(sd * 2.4, 0, 0.4); g.add(go); for (const z of [-0.6, 0.6]) cyl(go, 0.04, 0.04, 0.8, 0xFFFFFF, 0, 0.4, z); cyl(go, 0.04, 0.04, 1.24, 0xFFFFFF, 0, 0.8, 0, { rx: Math.PI / 2 }); box(go, 0.4, 0.8, 1.2, 0xFFFFFF, sd * 0.2, 0.4, 0, { transparent: 0.35 }); }
    const ch = group(); ch.position.set(0, 0, -1.9); g.add(ch); box(ch, 2.4, 1.4, 1.2, 0xFFFFFF, 0, 0.7, 0); box(ch, 2.6, 0.15, 1.4, 0x2F5AA8, 0, 1.45, 0); win(ch, -0.5, 0.8, 0.61, 0.5, 0.4); door(ch, 0.5, 0, 0.61, 0.45, 0.9, 0x2F5AA8);
    sph(g, 0.2, 0xFFFFFF, 0.6, 0.3, 0.9);
    return { g, top: 3.4 }; };
  B.earth = () => { const g = group(); // a house shaped like planet Earth on a stand: blue oceans, green continents, white clouds
    cyl(g, 0.9, 1.2, 0.5, 0x8A5A34, 0, 0.25, 0); cyl(g, 0.12, 0.12, 0.8, 0xD8A93A, 0, 0.8, 0, { metal: 0.6 });
    const e = group(); e.position.y = 3.0; e.rotation.z = 0.4; g.add(e); sph(e, 2.2, 0x2F7AD8, 0, 0, 0, { seg: 32, glow: 0.1 });
    for (let q = 0; q < 16; q++) { const u = q * 2.399, v = Math.acos(1 - 2 * ((q + 0.5) / 16)); const p = new THREE.Vector3(Math.sin(v) * Math.cos(u), Math.cos(v), Math.sin(v) * Math.sin(u)); if (q % 4 === 3) continue; const c = sph(e, 0.75 + (q % 3) * 0.25, q % 5 === 0 ? 0xE8D2A0 : 0x4EB85E, p.x * 1.95, p.y * 1.95, p.z * 1.95, { s: [1, 1, 0.35], seg: 10 }); c.lookAt(p.x * 9, p.y * 9 + 3, p.z * 9); }
    for (const y of [2.05, -2.05]) sph(e, 0.8, 0xFFFFFF, 0, y, 0, { s: [1, 0.3, 1] });
    tor(g, 2.6, 0.06, 0xD8A93A, 0, 3.0, 0, { rx: Math.PI / 2 + 0.3, metal: 0.6 }); K.spin(e, 0.3);
    door(g, 0, 1.3, 1.95, 0.6, 0.9, 0x1E4A8A, 0, 0.35); win(g, -0.9, 3.4, 2.0, 0.4, 0.4, -0.4); win(g, 0.9, 3.4, 2.0, 0.4, 0.4, 0.4);
    return { g, top: 5.8 }; };
  B.quran = () => { const g = group(); // an open Holy Quran on a carved wooden stand (rehal), on a marble plinth with a door
    box(g, 3.8, 1.2, 3.0, 0xF4F0E6, 0, 0.6, 0); box(g, 4.0, 0.15, 3.2, 0xD8A93A, 0, 1.27, 0, { metal: 0.5 });
    door(g, 0, 0, 1.51, 0.6, 0.95, 0x2F7A5A); win(g, -1.2, 0.65, 1.51, 0.4, 0.4); win(g, 1.2, 0.65, 1.51, 0.4, 0.4);
    const st = group(); st.position.set(0, 1.35, 0); g.add(st); // the rehal: two crossed carved boards
    for (const sd of [-1, 1]) box(st, 2.6, 0.14, 1.9, 0x8A5226, 0, 0.75, sd * 0.35, { rx: sd * 0.75 });
    const bk = group(); bk.position.set(0, 2.5, 0.15); bk.rotation.x = -0.55; g.add(bk); // the book lies open in the cradle, tilted to the street
    for (const sd of [-1, 1]) { const p = group(); p.rotation.z = -sd * 0.18; bk.add(p);
      box(p, 1.75, 0.1, 2.3, 0x1E6A4A, sd * 0.9, 0, 0); box(p, 1.65, 0.16, 2.2, 0xFFF8E8, sd * 0.87, 0.1, 0);
      box(p, 1.5, 0.02, 2.0, 0xFFFFFF, sd * 0.87, 0.19, 0, { map: K.pageMat() }); }
    box(bk, 0.12, 0.2, 2.3, 0x1E6A4A, 0, -0.02, 0);
    return { g, top: 4.4 }; };
  B.cocoa = () => { const g = group(); // a mug of cocoa: a big mug with a handle, cocoa on top with marshmallows, steam
    cyl(g, 2.0, 1.8, 3.8, 0xE85A6E, 0, 1.9, 0, { seg: 32 }); tor(g, 1.0, 0.28, 0xE85A6E, 2.1, 2.0, 0, { arc: Math.PI, rz: -Math.PI / 2 });
    cyl(g, 1.88, 1.88, 0.06, 0x6A3A1E, 0, 3.6, 0, { seg: 32 }); for (let q = 0; q < 6; q++) { const a = q * 1.1; box(g, 0.45, 0.4, 0.45, q % 2 ? 0xFFFFFF : 0xFFD6E0, Math.cos(a) * 0.9, 3.75, Math.sin(a) * 0.9, { r: 0.1 }); }
    for (let q = 0; q < 5; q++) K.steam(g, -0.6 + q * 0.3, 4.2, 0, q);
    for (let q = 0; q < 8; q++) sph(g, 0.16, 0xFFFFFF, Math.cos(q * 0.8) * 2.0, 0.8 + (q % 3) * 0.9, Math.sin(q * 0.8) * 2.0, { s: [1, 1, 0.3] });
    door(g, 0, 0.0, 1.95, 0.8, 1.3, 0x8A2A3A); win(g, -1.0, 2.3, 1.75, 0.45, 0.45, -0.5); win(g, 1.0, 2.3, 1.75, 0.45, 0.45, 0.5);
    return { g, top: 6.0 }; };

  // ---------- the city's own buildings ----------
  const civic = (wall, roof, name, h = 3.2, w = 4.2, d = 3.4, extra) => () => { const g = group();
    box(g, w, h, d, wall, 0, h / 2, 0); box(g, w + 0.2, 0.25, d + 0.2, roof, 0, h + 0.12, 0);
    for (let r = 0; r < Math.floor(h / 1.5); r++) for (let c = 0; c < 3; c++) win(g, -w / 3 + c * w / 3, 1.0 + r * 1.4, d / 2 + 0.01, 0.6, 0.6);
    plate(g, name, 0, h - 0.45, d / 2 + 0.03, Math.min(w - 0.4, 3.0), 0.5, '#1A1D44', '#FFD36E', 'bold 36px Caveat');
    door(g, 0, 0, d / 2 + 0.01, 0.9, 1.3, 0x5A3A28); if (extra) extra(g); return { g, top: h + 1 }; };
  const C = {
    school: civic(0xFFD6A0, 0xC8463D, 'Школа', 4.4, 4.8, 3.4, (g) => { cyl(g, 0.04, 0.04, 2, 0x8A96AA, 2.0, 5.4, 1.2); box(g, 0.7, 0.45, 0.03, 0x6FB6FF, 2.35, 6.1, 1.2); }),
    cinema: civic(0x8E6FD8, 0xFFD36E, 'Кино', 4.0, 4.6, 3.4, (g) => bulbs(g, Array.from({ length: 10 }, (_, q) => [-2.1 + q * 0.47, 3.6, 1.75]), 0.1)),
    cafe: civic(0xFFE7A8, 0xE0394F, 'Кафе', 3.0),
    hospital: civic(0xFFFFFF, 0x6FB6FF, 'Больница', 4.6, 4.8, 3.6, (g) => { box(g, 0.9, 0.3, 0.05, 0xE0263D, 0, 5.2, 1.82); box(g, 0.3, 0.9, 0.05, 0xE0263D, 0, 5.2, 1.82); box(g, 1.2, 1.2, 0.1, 0xFFFFFF, 0, 5.2, 1.78); }),
    bakery: civic(0xFFC8E0, 0x8E6FD8, 'Пекарня', 3.0),
    fire: civic(0xE0394F, 0xFFFFFF, 'Пожарная', 3.4, 4.6),
    shop: civic(0xBFE3FF, 0x2F5AA8, 'Магазин', 3.0),
    library: civic(0xE8D8FF, 0x6E4AB8, 'Библиотека', 3.6),
    post: civic(0xFFE27A, 0x2F5AA8, 'Почта', 3.0),
    police: civic(0x9CC8F0, 0x1E3A7A, 'Полиция', 3.4),
    rink: () => { const g = group(); const r = cyl(g, 1, 1, 0.06, 0xBFE3FF, 0, 0.03, 0, { metal: 0.1, rough: 0.1 }); r.scale.set(2.4, 1, 1.8); tor(g, 1, 0.08, 0xFFFFFF, 0, 0.12, 0, { rx: Math.PI / 2, s: [2.4, 1.8, 1] }); return { g, top: 1 }; },
    playground: () => { const g = group(); for (const x of [-1.2, 1.2]) for (const z of [-0.6, 0.6]) cyl(g, 0.06, 0.06, 2.2, 0xE0394F, x, 1.1, z); cyl(g, 0.06, 0.06, 2.4, 0xE0394F, 0, 2.2, 0, { rz: Math.PI / 2 }); for (const x of [-0.6, 0.6]) box(g, 0.5, 0.06, 0.3, 0x2F5AA8, x, 0.6, 0); const sl = box(g, 0.6, 0.06, 2.4, 0xFFD36E, 1.2, 0.8, 1.5); sl.rotation.x = 0.6; return { g, top: 2.4 }; },
  };
  return { B, C };
}
