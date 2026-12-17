// UNDERWATER CITY, SERIES 3 HOUSES — the queue from series 2 and the first new orders from the comments.
// Same rules as models.js: front faces +z, base at y = 0, footprint about 5 x 5, each returns { g, top }.
export function makeModelsU3(THREE, K, B, live) {
  const { box, cyl, sph, cone, tor, cap, win, door, bulbs, plate, cottage, group, spin, canvasTex } = K;
  const wrap = B._wrap, recolor = B._recolor, castle = B._castle, starSolid = B._starSolid;
  const PI = Math.PI;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const tube = (p, pts, r, c, o = {}) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, r, 10), new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, emissive: o.glow ? c : 0x000000, emissiveIntensity: o.glow || 0, transparent: !!o.transparent, opacity: o.transparent || 1 })); m.castShadow = true; p.add(m); return m; };
  let sd = 11; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  const eyes = (p, x, y, z, s = 1, gap = 0.45) => { for (const k of [-1, 1]) { sph(p, 0.22 * s, 0xFFFFFF, x + k * gap * s, y, z, { seg: 12 }); sph(p, 0.12 * s, 0x1A1A22, x + k * gap * s, y, z + 0.14 * s, { seg: 10 }); } };
  const flowers = (p, pts) => pts.forEach(([x, z], q) => { cyl(p, 0.04, 0.04, 0.5, 0x3EA84A, x, 0.25, z); sph(p, 0.2, [0xFF6F8A, 0xFFD36E, 0xB48AF2, 0xFFFFFF, 0xFF9A4A][q % 5], x, 0.55, z, { seg: 10 }); });

  // ======================= the first house =======================
  B.shellFirst = () => { const m = wrap(B.shell(), 1.25); const g = m.g; // for @alisamazalevskaia: a big scallop-shell house with a pearl, sea flowers and a path of small shells
    flowers(g, [[-2.2, 1.6], [2.2, 1.7], [-1.8, 2.3], [1.7, 2.4]]); for (let q = 0; q < 6; q++) sph(g, 0.18, q % 2 ? 0xFFD6E0 : 0xFFF1E6, (q - 2.5) * 0.35, 0.08, 1.6 + q * 0.15, { s: [1, 0.4, 1], seg: 10 });
    return { g, top: m.top }; };

  // ======================= the queue from series 2 =======================
  B.villaBalcony = () => { const m = wrap(B.villaPool2(), 1.12); const g = m.g; // for @nusrsslt: the biggest villa — a balcony, benches and a pool
    for (const x of [-2.4, 2.4]) { box(g, 1.3, 0.12, 0.4, 0x8A5A34, x, 0.45, 2.6); for (const k of [-0.5, 0.5]) box(g, 0.1, 0.45, 0.35, 0x3A3E48, x + k, 0.22, 2.6); box(g, 1.3, 0.4, 0.08, 0x8A5A34, x, 0.75, 2.42); }
    return m; };
  B.catWhite = () => { const m = K.cat(0xFFFFFF, 0xFFD6E4, 1.0, 0xD8D8E0); door(m.g, 0, 0.1, 1.45, 0.6, 1.0, 0xE07A9A, 0, -0.3); tor(m.g, 0.9, 0.12, 0xFF6FA8, 0, 3.3, 0.5, { rx: PI / 2.4 }); return m; }; // for @samira_0123456789
  B.catGrey = () => { const m = K.cat(0x9AA0AA, 0xE8E8EC, 1.0, 0x6A6E78); door(m.g, 0, 0.1, 1.45, 0.6, 1.0, 0x5A6070, 0, -0.3); return m; }; // for @ver0nika_son: a grey cat house

  B.conchHouse = () => { const g = group(); // for @vazira1482: a house made from a big spiral sea shell — cream and coral whorls going up to a point, a pink lip round the door
    for (let q = 0; q < 7; q++) { const r = 2.3 - q * 0.3, y = 0.6 + q * 0.75; tor(g, r, 0.42 - q * 0.04, q % 2 ? 0xFFE6D0 : 0xFFC8A8, 0, y, 0, { rx: PI / 2, rz: q * 0.5, s: [1, 1, 1.1] }); }
    cone(g, 2.2, 6.0, 0xFFF1E6, 0, 3.3, 0, { seg: 28 }); cyl(g, 2.3, 2.4, 0.5, 0xFFE6D0, 0, 0.25, 0, { seg: 28 });
    tor(g, 0.75, 0.2, 0xFF8AA8, 0, 1.0, 2.25, { s: [1, 1.3, 1] }); door(g, 0, 0.3, 2.3, 0.75, 1.2, 0xE07A9A);
    for (const [x, y, ry] of [[-1.2, 2.4, -0.5], [1.2, 2.4, 0.5], [0, 3.8, 0]]) win(g, x, y, Math.sqrt(Math.max(0.1, (2.2 - (y - 0.3) * 0.36) ** 2 - x * x)) + 0.02, 0.35, 0.35, ry);
    sph(g, 0.3, 0xFFFFFF, 1.6, 0.3, 1.9, { glow: 0.6, seg: 12 }); return { g, top: 6.6 }; };

  B.oceanMonument = () => { const g = group(); // for @and_rey6267: the blocky underwater temple from the block game — prismarine steps, glowing sea lanterns, a gold block inside, guardians swimming round
    const pr = 0x3E9A8A, prD = 0x2A6A6A, lan = 0xDFF8FF;
    box(g, 5.4, 0.8, 5.4, prD, 0, 0.4, 0); box(g, 4.4, 1.6, 4.4, pr, 0, 1.6, 0); box(g, 3.2, 1.4, 3.2, prD, 0, 3.1, 0); box(g, 2.0, 1.2, 2.0, pr, 0, 4.4, 0);
    for (const [x, z] of [[-2.0, -2.0], [2.0, -2.0], [-2.0, 2.0], [2.0, 2.0]]) { box(g, 0.9, 3.0, 0.9, prD, x, 1.5, z); box(g, 0.6, 0.6, 0.6, lan, x, 3.3, z, { glow: 2 }); }
    for (const x of [-1, 0, 1]) box(g, 0.5, 0.5, 0.1, lan, x * 1.2, 2.0, 2.22, { glow: 2 }); box(g, 0.6, 0.6, 0.6, lan, 0, 5.3, 0, { glow: 2.4 });
    box(g, 1.0, 1.4, 0.12, 0x12302E, 0, 1.2, 2.22); box(g, 0.5, 0.5, 0.5, 0xFFD32A, 0, 1.0, 2.0, { metal: 0.6, glow: 0.3 });
    const guardian = (x, y, z, ry, s) => { const q = group(); q.position.set(x, y, z); q.rotation.y = ry; q.scale.setScalar(s); g.add(q);
      box(q, 1.2, 1.0, 1.0, 0x7AB8A0, 0, 0, 0); box(q, 0.55, 0.55, 0.1, 0xFFFFFF, 0, 0.05, 0.52); box(q, 0.25, 0.3, 0.1, 0xE0702A, 0, 0.05, 0.58);
      for (const [a, b, c] of [[0, 0.65, 0], [0.7, 0, 0], [-0.7, 0, 0], [0, -0.6, 0], [0.5, 0.5, 0.4], [-0.5, 0.5, 0.4]]) cone(q, 0.1, 0.35, 0xE0702A, a, b, c, { seg: 4, rz: Math.atan2(-a, b || 0.001) });
      box(q, 0.4, 0.4, 0.8, 0x7AB8A0, 0, 0, -0.85); box(q, 0.2, 0.6, 0.4, 0xE0702A, 0, 0, -1.35); };
    guardian(-2.9, 3.6, 1.4, 0.6, 0.8); guardian(2.8, 2.6, 1.8, -0.5, 0.7); guardian(1.2, 6.4, -0.5, 2.6, 0.6);
    return { g, top: 6.8 }; };

  B.furSeal = () => { const g = group(); // for @margomacaroni: a «морской котик» house — a shiny brown fur seal sitting up, a door in its belly, flippers, whiskers and a ball on its nose
    const br = 0x7A5A44;
    sph(g, 2.0, br, 0, 1.8, 0, { s: [1, 1.0, 0.95], rough: 0.35 }); sph(g, 1.3, br, 0, 3.9, 0.4, { s: [1, 1, 1], rough: 0.35 }); sph(g, 1.2, 0xB89878, 0, 1.6, 1.1, { s: [1, 1.2, 0.5] });
    sph(g, 0.5, 0x9A7A64, 0, 3.6, 1.55, { s: [1, 0.7, 0.8] }); sph(g, 0.16, 0x1A1A22, 0, 3.8, 2.0, { seg: 10 }); eyes(g, 0, 4.3, 1.5, 1.3, 0.38);
    for (const k of [-1, 1]) { for (const a of [-0.2, 0.1]) box(g, 0.7, 0.03, 0.03, 0xFFFFFF, k * 0.6, 3.6 + a, 1.65, { rz: k * a }); box(g, 0.5, 0.15, 1.2, br, k * 1.9, 1.3, 0.8, { r: 0.07, ry: k * 0.4, rz: k * 0.5 }); box(g, 1.2, 0.15, 0.6, br, k * 0.8, 0.1, -1.6, { r: 0.07 }); }
    door(g, 0, 0.2, 1.65, 0.7, 1.1, 0x5A3A28); win(g, -0.65, 2.1, 1.55, 0.3, 0.3, -0.4); win(g, 0.65, 2.1, 1.55, 0.3, 0.3, 0.4);
    sph(g, 0.6, 0xFF5A6E, 0, 5.6, 1.5, { seg: 16 }); tor(g, 0.6, 0.1, 0xFFD36E, 0, 5.6, 1.5, { rx: 0.4 });
    return { g, top: 6.4 }; };

  const jelly = (c, c2) => () => { const g = group(); // a jellyfish house: a glowing bell for a roof, a round room under it with a door, long wavy tentacles down to the sand
    cyl(g, 1.5, 1.6, 2.4, 0xFFF4FA, 0, 1.2, 0, { seg: 24 }); door(g, 0, 0, 1.58, 0.7, 1.2, c2); for (const a of [-0.8, 0.8]) win(g, Math.sin(a) * 1.55, 1.6, Math.cos(a) * 1.55, 0.35, 0.35, a);
    sph(g, 2.6, c, 0, 2.4, 0, { half: true, s: [1, 0.85, 1], seg: 32, transparent: 0.85, glow: 0.5 }); tor(g, 2.55, 0.18, c2, 0, 2.45, 0, { rx: PI / 2, glow: 0.4 });
    for (let q = 0; q < 6; q++) sph(g, 0.25, 0xFFFFFF, Math.cos(q) * 1.4, 3.6 + (q % 2) * 0.5, Math.sin(q) * 1.4, { glow: 0.8, seg: 8 });
    for (let q = 0; q < 10; q++) { const a = q / 10 * PI * 2 + 0.3, r = 2.2; const x = Math.cos(a) * r, z = Math.sin(a) * r; if (z > 1.2 && Math.abs(x) < 1.0) continue;
      tube(g, [V(x, 2.4, z), V(x * 1.1 + 0.3, 1.6, z * 1.1), V(x * 1.0 - 0.3, 0.8, z * 1.0), V(x * 1.15, 0.1, z * 1.15)], 0.1, c, { glow: 0.5, transparent: 0.85 }); }
    return { g, top: 5.0 }; };
  B.jellyBlue = jelly(0x8AB8FF, 0x5A6AD8); // for @maram219915
  B.jellyPink = jelly(0xFF8AD8, 0xD84A9A); // for @kirka_p200 (she asked twice)

  B.cozyMushroom = () => { const g = group(); // for @vizaeva.n (she asked twice): a cosy brown mushroom house — a round cream stem with a round door and windows, a wide cap, a lantern, a little fence and flowers
    cyl(g, 1.5, 1.7, 2.8, 0xFFF1DA, 0, 1.4, 0, { seg: 28 }); door(g, 0, 0, 1.62, 0.75, 1.3, 0x8A5A34); for (const a of [-0.9, 0.9]) win(g, Math.sin(a) * 1.6, 1.7, Math.cos(a) * 1.6, 0.4, 0.4, a);
    sph(g, 2.8, 0xA0623A, 0, 2.6, 0, { half: true, s: [1, 0.6, 1], seg: 32 }); cyl(g, 2.8, 2.6, 0.2, 0xF4E2C8, 0, 2.6, 0, { seg: 32 });
    for (let q = 0; q < 7; q++) { const a = q * 0.9; sph(g, 0.3, 0xFFF1DA, Math.cos(a) * 1.6, 3.6 + (q % 2) * 0.3, Math.sin(a) * 1.6, { s: [1, 0.4, 1], seg: 10 }); }
    cyl(g, 0.15, 0.2, 0.6, 0xFFF1DA, 0.6, 4.3, 0); win(g, 0.6, 4.7, 0.16, 0.2, 0.25);
    cyl(g, 0.05, 0.05, 1.4, 0x3A3E48, 1.4, 0.7, 2.1); sph(g, 0.22, 0xFFE3A0, 1.4, 1.5, 2.1, { glow: 2, seg: 10 });
    for (let q = 0; q < 7; q++) box(g, 0.1, 0.5, 0.1, 0xFFFFFF, -2.4 + q * 0.4, 0.25, 2.4); box(g, 2.6, 0.08, 0.06, 0xFFFFFF, -1.2, 0.4, 2.4);
    flowers(g, [[-2.0, 1.8], [-1.4, 2.0], [2.2, 1.0], [2.0, -1.2], [-2.2, -0.8]]);
    return { g, top: 4.8 }; };

  B.mosasaurus = () => { const g = group(); // for @shaiakhmetov845: a mosasaurus — a huge sea lizard swimming in a curve over its rock house, long jaws full of teeth, four flippers, a tail fin
    const sk = 0x4A6A8A, bel = 0xD8E4E8;
    sph(g, 2.0, 0x7A8A8E, 0, 0.6, 0, { s: [1.3, 0.8, 1.1], flat: true, seg: 10 }); door(g, 0, 0.2, 1.95, 0.7, 1.1, 0x3A3E48); win(g, -1.2, 1.0, 1.7, 0.35, 0.35, -0.5);
    const path = [V(-2.6, 3.4, -1.4), V(-1.2, 4.0, 0.0), V(0.6, 4.4, 0.6), V(2.2, 4.0, -0.3), V(2.6, 3.6, -1.6)];
    const cv = new THREE.CatmullRomCurve3(path); for (let q = 0; q <= 24; q++) { const u = q / 24, P = cv.getPoint(u), r = 0.75 * Math.sin(Math.min(1, u * 1.3 + 0.2) * PI) + 0.12; sph(g, r, sk, P.x, P.y, P.z, { seg: 14 }); sph(g, r * 0.8, bel, P.x, P.y - r * 0.35, P.z + 0.05, { seg: 12 }); }
    const hp = cv.getPoint(0); const H = group(); H.position.copy(hp); H.rotation.y = -0.7; g.add(H);
    box(H, 0.9, 0.5, 1.8, sk, 0, 0.25, -0.9, { r: 0.2 }); box(H, 0.8, 0.25, 1.6, bel, 0, -0.2, -0.8, { r: 0.1, rx: 0.15 });
    for (let q = 0; q < 6; q++) for (const k of [-1, 1]) cone(H, 0.06, 0.18, 0xFFFFFF, k * 0.36, 0.0, -0.4 - q * 0.25, { seg: 4, rx: PI });
    for (const k of [-1, 1]) { sph(H, 0.14, 0xFFD32A, k * 0.42, 0.4, -0.5, { seg: 8 }); sph(H, 0.07, 0x1A1A22, k * 0.48, 0.42, -0.52, { seg: 6 }); }
    for (const u of [0.3, 0.55]) { const P = cv.getPoint(u); for (const k of [-1, 1]) box(g, 1.2, 0.1, 0.5, sk, P.x + 0.2, P.y - 0.4, P.z + k * 0.7, { r: 0.04, ry: 0.6, rz: k * 0.3 }); }
    const tp = cv.getPoint(1); box(g, 0.1, 1.4, 0.8, sk, tp.x + 0.2, tp.y, tp.z - 0.3, { r: 0.04, ry: 0.4 });
    return { g, top: 5.4 }; };

  B.aquariumHouse = () => { const g = group(); // for @kseniiacherneva: an aquarium house — glass walls full of water with fish, weed and a treasure chest, a roof on top and a door at the side
    box(g, 4.6, 0.4, 3.6, 0x2A3A5A, 0, 0.2, 0); box(g, 4.4, 3.2, 3.4, 0x6FD8FF, 0, 2.0, 0, { transparent: 0.35, rough: 0.05 }); box(g, 4.6, 0.3, 3.6, 0x2A3A5A, 0, 3.75, 0);
    box(g, 4.2, 0.3, 3.2, 0xE8D29A, 0, 0.55, 0); for (let q = 0; q < 5; q++) tube(g, [V(-1.6 + q * 0.8, 0.6, -1), V(-1.4 + q * 0.8, 1.6, -0.9), V(-1.7 + q * 0.8, 2.6, -1.1)], 0.07, 0x3EA84A);
    box(g, 0.6, 0.4, 0.4, 0x8A5A2A, 1.3, 0.9, 0.6); sph(g, 0.1, 0xFFD32A, 1.3, 1.15, 0.8, { glow: 0.8, seg: 8 });
    const fish = (x, y, z, c) => { sph(g, 0.3, c, x, y, z, { s: [1.5, 1, 0.6], seg: 12 }); cone(g, 0.2, 0.35, c, x - 0.55, y, z, { rz: PI / 2, seg: 4 }); };
    fish(-0.9, 2.2, 0.6, 0xFF8A1E); fish(0.8, 2.8, -0.2, 0xFFD32A); fish(-0.2, 1.4, 0.9, 0x4AB8FF); fish(1.4, 2.0, 0.9, 0xFF5A8A);
    cone(g, 3.4, 1.4, 0x3A7AC8, 0, 4.6, 0, { seg: 4, ry: PI / 4 }); door(g, 2.31, 0.4, 0, 0.7, 1.2, 0xFFFFFF, PI / 2);
    for (let q = 0; q < 5; q++) sph(g, 0.1 + q * 0.03, 0xFFFFFF, -1.4 + Math.sin(q) * 0.2, 1.2 + q * 0.5, 0.2, { transparent: 0.5, seg: 8 });
    return { g, top: 5.4 }; };

  B.tower400 = () => K.tower(0x3A7AC8, 24, '400', (g, y) => { // for @_amirovv08: 400 floors with a seafood restaurant on the very top
    cyl(g, 2.8, 2.4, 1.6, 0xFFFFFF, 0, y + 0.8, 0, { seg: 28 }); for (let q = 0; q < 10; q++) { const a = q / 10 * PI * 2; win(g, Math.sin(a) * 2.62, y + 0.9, Math.cos(a) * 2.62, 0.5, 0.6, a); }
    cyl(g, 3.0, 3.0, 0.2, 0xE0394F, 0, y + 1.7, 0, { seg: 28 }); plate(g, 'Морепродукты', 0, y + 2.3, 1.2, 3.4, 0.6, '#E0394F', '#FFFFFF');
    const cr = group(); cr.position.set(0, y + 3.0, -0.2); g.add(cr); sph(cr, 0.8, 0xE0402A, 0, 0, 0, { s: [1.3, 0.6, 1] }); eyes(cr, 0, 0.6, 0.4, 0.8, 0.3);
    for (const k of [-1, 1]) { sph(cr, 0.35, 0xE0402A, k * 1.4, 0.4, 0.3, { s: [1, 0.7, 0.6] }); for (let l = 0; l < 3; l++) cap(cr, 0.07, 0.5, 0xE0402A, k * (0.9 + l * 0.15), -0.4, -0.4 + l * 0.35, { rz: k * 0.6 }); } });

  B.friesHouse = () => { const g = group(); // for @artuh.anna: a French fries house — a red carton with a smile, golden fries sticking out of the top, a door and windows in the carton
    const m = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 1.8, 3.6, 4, 1), new THREE.MeshStandardMaterial({ color: 0xE0302A, roughness: 0.6 })); m.rotation.y = PI / 4; m.position.y = 1.8; m.castShadow = true; g.add(m);
    for (let q = 0; q < 26; q++) { const x = (rnd() - 0.5) * 2.6, z = (rnd() - 0.5) * 2.6; box(g, 0.32, 2.0 + rnd() * 1.4, 0.32, 0xFFD24A, x, 3.8 + rnd() * 0.4, z, { rz: (rnd() - 0.5) * 0.3, rx: (rnd() - 0.5) * 0.3 }); }
    door(g, 0, 0, 1.52, 0.8, 1.3, 0xFFD24A, 0, -0.14); for (const x of [-0.9, 0.9]) win(g, x, 2.0, 1.64, 0.4, 0.4); eyes(g, 0, 2.9, 1.82, 1.2, 0.5); tor(g, 0.4, 0.07, 0xFFFFFF, 0, 2.55, 1.82, { arc: PI, rz: PI });
    return { g, top: 6.0 }; };

  B.dioraHouse = () => { const m = cottage(0xE8D0F8, 0x8A5AD8, { door: 0xFFFFFF, flowers: 0xFF8AD8 }); const g = m.g; // for @dioxxa_xm: a lilac house with a big sign «Диёраа» on top
    for (const x of [-1.6, 1.6]) cyl(g, 0.08, 0.08, 1.4, 0xFFFFFF, x, m.top + 0.1, 0.6); plate(g, 'Диёраа', 0, m.top + 0.7, 0.66, 3.8, 1.0, '#FF6FB0', '#FFFFFF', 'bold 60px Caveat');
    bulbs(g, Array.from({ length: 12 }, (_, q) => [-1.9 + q * 0.345, m.top + 1.28, 0.7]), 0.07); return { g, top: m.top + 1.6 }; };

  const shark = (p, x, y, z, ry, s) => { const q = group(); q.position.set(x, y, z); q.rotation.y = ry; q.scale.setScalar(s); p.add(q); // a friendly grey shark with a white belly and a big grin
    sph(q, 1.0, 0x6A7A8E, 0, 0, 0, { s: [2.4, 0.9, 0.9], seg: 20 }); sph(q, 0.85, 0xF0F4F6, 0.2, -0.3, 0, { s: [2.2, 0.6, 0.8], seg: 18 });
    cone(q, 0.5, 1.2, 0x6A7A8E, -0.2, 1.0, 0, { seg: 3, rz: -0.25, s: [1, 1, 0.3] }); cone(q, 0.5, 1.3, 0x6A7A8E, -2.6, 0.5, 0, { seg: 3, rz: 0.9, s: [1, 1, 0.3] }); cone(q, 0.4, 1.0, 0x6A7A8E, -2.5, -0.4, 0, { seg: 3, rz: 2.3, s: [1, 1, 0.3] });
    for (const k of [-1, 1]) { cone(q, 0.35, 0.9, 0x6A7A8E, 0.5, -0.6, k * 0.8, { seg: 3, rx: k * 2.0, s: [1, 1, 0.3] }); sph(q, 0.16, 0xFFFFFF, 1.5, 0.25, k * 0.6, { seg: 10 }); sph(q, 0.09, 0x1A1A22, 1.6, 0.27, k * 0.66, { seg: 8 }); }
    tor(q, 0.55, 0.07, 0x5A1A2A, 1.9, -0.25, 0, { arc: PI, rx: PI / 2, rz: PI / 2 }); for (let t = 0; t < 6; t++) cone(q, 0.06, 0.16, 0xFFFFFF, 1.75 + Math.cos(t / 5 * PI) * 0.02, -0.15, (t / 5 - 0.5) * 0.9, { seg: 4, rx: PI }); return q; };
  B._shark = shark;
  B.sharkHouse = () => { const m = cottage(0x6AB8E8, 0x2A4A8A, { door: 0xFFFFFF, flowers: 0xFFFFFF }); const g = m.g; // for @suliman0430: a sea-blue house with a big friendly shark swimming over its roof
    shark(g, 0, m.top + 1.1, 0.2, -0.3, 0.9); for (let q = 0; q < 5; q++) sph(g, 0.12 + q * 0.03, 0xFFFFFF, 2.3, m.top + 1.6 + q * 0.4, 0.4, { transparent: 0.5, seg: 8 }); return { g, top: m.top + 2.2 }; };

  B.pinkStar = () => { const g = group(); // for @velvetrose_2011: a pink starfish house standing on two legs — dots on it, a door, windows, little eyes and a smile
    const st = starSolid(g, 2.6, 1.0, 0xFF8AB8, 0, 2.6, -0.5); for (let q = 0; q < 14; q++) { const a = q * 2.4, r = 0.6 + (q % 4) * 0.45; sph(g, 0.12, 0xFFD6E8, Math.cos(a) * r, 2.6 + Math.sin(a) * r, 0.62, { seg: 8, s: [1, 1, 0.5] }); }
    door(g, 0, 0.6, 0.55, 0.6, 1.0, 0xC84A8A); for (const x of [-0.9, 0.9]) win(g, x, 2.5, 0.56, 0.3, 0.3); eyes(g, 0, 3.6, 0.6, 1.1, 0.35); tor(g, 0.3, 0.06, 0x8A1A4A, 0, 3.25, 0.62, { arc: PI, rz: PI });
    flowers(g, [[-1.8, 1.4], [1.8, 1.4], [-2.0, 0.4]]); return { g, top: 5.4 }; };

  B.glowSeal = () => { const g = group(); // for @lianarhideq: a big round aquarium with a glowing white seal swimming inside, bubbles rising, a glowing rim
    cyl(g, 2.6, 2.8, 0.6, 0x2A3A5A, 0, 0.3, 0, { seg: 32 }); cyl(g, 2.5, 2.5, 4.6, 0x6FD8FF, 0, 2.9, 0, { seg: 32, transparent: 0.3, rough: 0.05 }); tor(g, 2.5, 0.14, 0xBFF4FF, 0, 5.2, 0, { rx: PI / 2, glow: 1.5 });
    const s = group(); s.position.set(0, 2.8, 0.2); s.rotation.z = 0.3; g.add(s); const wm = { glow: 0.9, rough: 0.3 };
    sph(s, 0.9, 0xEAF8FF, 0, 0, 0, { s: [1.6, 0.9, 0.9], ...wm }); sph(s, 0.6, 0xEAF8FF, 1.3, 0.35, 0, { ...wm }); eyes(s, 1.5, 0.45, 0.5, 0.9, 0.25); sph(s, 0.08, 0x1A1A22, 1.9, 0.3, 0.3, { seg: 6 });
    for (const k of [-1, 1]) box(s, 0.7, 0.1, 0.35, 0xEAF8FF, 0.3, -0.6, k * 0.6, { r: 0.04, rz: -0.4, ...wm }); box(s, 0.5, 0.1, 0.9, 0xEAF8FF, -1.5, -0.1, 0, { r: 0.04, ...wm });
    for (let q = 0; q < 9; q++) sph(g, 0.1 + (q % 3) * 0.05, 0xFFFFFF, Math.sin(q * 2) * 1.2, 1.0 + q * 0.45, Math.cos(q * 2) * 0.8, { transparent: 0.5, seg: 8 });
    door(g, 0, 0, 2.78, 0.7, 0.5, 0x2A3A5A); return { g, top: 5.6 }; };

  B.castleAlice = () => castle(0xFFF6E8, 0x3A5AC8, 0xE0394F, 1.2); // for @alice.berlinetz: «замок»

  B.poolBalcony = () => { const g = group(); // for @saynovnaaa_0777: a modern two-storey house with a long glass balcony and a big pool in front with loungers
    box(g, 4.4, 2.0, 2.6, 0xF4F0E6, 0, 1.0, -1.1); box(g, 4.8, 1.8, 3.0, 0xFFFFFF, 0, 2.9, -1.1); box(g, 5.0, 0.15, 3.4, 0x3A3E48, 0, 3.85, -1.1);
    for (let q = 0; q < 4; q++) win(g, -1.65 + q * 1.1, 1.1, 0.21, 0.8, 1.2); for (let q = 0; q < 4; q++) win(g, -1.65 + q * 1.1, 2.9, 0.41, 0.8, 1.0);
    box(g, 4.8, 0.12, 1.2, 0xE8E2D6, 0, 2.05, 0.9); box(g, 4.8, 0.7, 0.05, 0xBFEFFF, 0, 2.45, 1.48, { transparent: 0.45 }); box(g, 4.8, 0.06, 0.08, 0x3A3E48, 0, 2.82, 1.48);
    box(g, 4.6, 0.25, 2.0, 0xE8E2D6, 0, 0.12, 1.4); box(g, 4.0, 0.08, 1.5, 0x3AC8E8, 0, 0.26, 1.5, { glow: 0.35 });
    for (const x of [-1.6, 1.6]) { box(g, 0.5, 0.12, 1.1, 0xFFFFFF, x, 0.35, 2.7, { rx: -0.15 }); } cyl(g, 0.08, 0.1, 2.4, 0x8A5A34, 2.4, 1.2, 2.4); for (let q = 0; q < 5; q++) box(g, 1.2, 0.05, 0.35, 0x3EA84A, 2.4 + Math.cos(q * 1.26) * 0.5, 2.4, 2.4 + Math.sin(q * 1.26) * 0.5, { ry: -q * 1.26, rz: -0.4 });
    return { g, top: 4.4 }; };

}
