// UNDERWATER CITY, SERIES 4 HOUSES — every new order from the comments under series 3.
// Same rules as models.js: front faces +z, base at y = 0, footprint about 5 x 5, each returns { g, top }.
export function makeModelsU4(THREE, K, B, live) {
  const { box, cyl, sph, cone, tor, cap, win, door, bulbs, plate, cottage, group, heart } = K;
  const wrap = B._wrap, recolor = B._recolor, castle = B._castle, starSolid = B._starSolid, flagTower = B._flagTower;
  const PI = Math.PI;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const tube = (p, pts, r, c, o = {}) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, r, 10), new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, emissive: o.glow ? c : 0x000000, emissiveIntensity: o.glow || 0 })); m.castShadow = true; p.add(m); return m; };
  let sd = 17; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  const eyes = (p, x, y, z, s = 1, gap = 0.45) => { for (const k of [-1, 1]) { sph(p, 0.22 * s, 0xFFFFFF, x + k * gap * s, y, z, { seg: 12 }); sph(p, 0.12 * s, 0x1A1A22, x + k * gap * s, y, z + 0.14 * s, { seg: 10 }); } };
  const flowers = (p, pts) => pts.forEach(([x, z], q) => { cyl(p, 0.04, 0.04, 0.5, 0x3EA84A, x, 0.25, z); sph(p, 0.2, [0xFF6F8A, 0xFFD36E, 0xB48AF2, 0xFFFFFF, 0xFF9A4A][q % 5], x, 0.55, z, { seg: 10 }); });
  const pool = (p, x, z, w, d) => { box(p, w + 0.4, 0.25, d + 0.4, 0xE8E2D6, x, 0.12, z); box(p, w, 0.08, d, 0x3AC8E8, x, 0.26, z, { glow: 0.35 }); };
  const palm = (p, x, z, h = 3.2) => { cyl(p, 0.12, 0.16, h, 0x8A5A34, x, h / 2, z, { rz: 0.12 }); for (let q = 0; q < 6; q++) box(p, 1.5, 0.05, 0.42, 0x3EA84A, x + 0.2 + Math.cos(q * 1.05) * 0.65, h, z + Math.sin(q * 1.05) * 0.65, { ry: -q * 1.05, rz: -0.45 }); };

  // ======================= the first house =======================
  B.filletHouse = () => { const g = group(); // for @inka1s: «дом в виде филе» — a big pink salmon fillet lying on a plate, white fat stripes across it, a lemon slice and dill, a door and windows in its side
    cyl(g, 2.9, 2.7, 0.25, 0xF4F6FA, 0, 0.12, 0, { seg: 40 }); tor(g, 2.8, 0.1, 0x6FB6FF, 0, 0.26, 0, { rx: PI / 2 });
    const f = group(); f.position.set(0, 0.25, 0); g.add(f); box(f, 4.4, 2.4, 3.0, 0xFF8A6A, 0, 1.2, 0, { r: 0.7 });
    for (let q = 0; q < 6; q++) box(f, 0.14, 2.3, 3.04, 0xFFE4D8, -1.7 + q * 0.68, 1.2, 0, { rz: 0.35, r: 0.05 }); box(f, 4.0, 0.15, 2.6, 0xC86A4A, 0, 0.05, 0, { r: 0.05 });
    door(f, 0.3, 0.1, 1.52, 0.7, 1.2, 0xFFFFFF); for (const x of [-1.3, 1.5]) win(f, x, 1.5, 1.52, 0.4, 0.4);
    const l = group(); l.position.set(1.9, 2.75, 0.4); l.rotation.set(-0.3, 0, 0.3); g.add(l); cyl(l, 0.7, 0.7, 0.15, 0xFFE04A, 0, 0, 0, { seg: 24 }); for (let q = 0; q < 6; q++) box(l, 0.04, 0.16, 1.2, 0xFFF8C8, 0, 0, 0, { ry: q * PI / 6 });
    for (let q = 0; q < 5; q++) tube(g, [V(-1.4 + q * 0.18, 2.6, -0.4), V(-1.2 + q * 0.2, 3.1, -0.2), V(-1.0 + q * 0.25, 3.4, 0.1)], 0.05, 0x3EA84A);
    return { g, top: 4.0 }; };

  // ======================= the orders =======================
  B.mermaidVilla = () => { const g = group(); // for @adelia.7771: a mermaid villa — a pearl-white villa with a turquoise shell roof, a pool shaped like a lagoon and two mermaids on its rocks
    box(g, 4.2, 2.4, 2.6, 0xFFF6F0, 0, 1.2, -1.0); sph(g, 2.6, 0x2AB8B8, 0, 2.4, -1.0, { half: true, s: [1, 0.5, 0.75], seg: 28 });
    for (let q = 0; q < 9; q++) box(g, 0.08, 0.08, 1.9, 0xFFFFFF, Math.sin((q - 4) * 0.33) * 1.6, 2.5 + Math.cos((q - 4) * 0.33) * 0.9, -0.2, { ry: (q - 4) * 0.2 });
    for (const x of [-1.3, 1.3]) win(g, x, 1.4, 0.31, 0.6, 0.8); door(g, 0, 0, 0.31, 0.8, 1.4, 0xFF8AC0); pool(g, 0, 1.8, 4.2, 1.6);
    const mer = (x, z, tail, hair, ry) => { const m = group(); m.position.set(x, 0.35, z); m.rotation.y = ry; g.add(m); sph(m, 0.45, 0x8A8E98, 0, 0.2, 0, { s: [1.3, 0.6, 1], flat: true, seg: 8 });
      tube(m, [V(0, 0.5, 0), V(0.4, 0.5, 0.2), V(0.8, 0.35, 0.3)], 0.16, tail); cone(m, 0.25, 0.35, tail, 0.95, 0.35, 0.35, { rz: -PI / 2, s: [1, 1, 0.3] });
      box(m, 0.35, 0.5, 0.25, 0xF2C8A0, 0, 0.85, 0, { r: 0.1 }); sph(m, 0.22, 0xF2C8A0, 0, 1.25, 0, { seg: 12 }); sph(m, 0.25, hair, 0, 1.3, -0.07, { seg: 12 }); box(m, 0.4, 0.6, 0.1, hair, 0, 0.95, -0.14); };
    mer(-1.8, 2.8, 0x3EC8A0, 0xE0302A, 0.4); mer(1.8, 2.8, 0xB48AF2, 0xFFD36E, -0.4); return { g, top: 3.8 }; };

  B.catTabby = () => { const m = K.cat(0xB8B0A8, 0xF4F0EA, 1.0, 0x6A6460); door(m.g, 0, 0.1, 1.45, 0.6, 1.0, 0x5A6070, 0, -0.3); return m; }; // for @4883.nazar: «дом кошка»

  B.wingedPig = () => { const g = group(); // for @aiyyna_snow: a flying pig house — a round pink pig with white feathered wings, a curly tail, a snout, a door in its belly, floating on a little cloud
    const pk = 0xFFA8C0; sph(g, 1.3, 0xFFFFFF, 0, 0.6, 0, { s: [1.8, 0.5, 1.4], seg: 16 }); for (const [x, z] of [[-1.2, 0.3], [1.1, -0.2], [0.2, 0.9]]) sph(g, 0.7, 0xFFFFFF, x, 0.8, z, { seg: 12 });
    const p = group(); p.position.y = 2.6; g.add(p); sph(p, 1.8, pk, 0, 0, 0, { s: [1.25, 1, 1], seg: 28 }); cyl(p, 0.55, 0.55, 0.4, 0xFF8AAA, 0, 0.1, 1.85, { rx: PI / 2 });
    for (const k of [-1, 1]) { sph(p, 0.12, 0xC8506A, k * 0.2, 0.1, 2.06, { seg: 8 }); cone(p, 0.4, 0.6, pk, k * 1.0, 1.6, 0.6, { rz: k * 0.4 }); for (const z of [-0.8, 0.8]) cyl(p, 0.25, 0.25, 1.0, pk, k * 1.1, -1.6, z); }
    eyes(p, 0, 0.8, 1.6, 1.0, 0.55); door(p, 0, -1.3, 1.25, 0.6, 0.9, 0xC8506A, 0, -0.5);
    for (const k of [-1, 1]) for (let q = 0; q < 4; q++) { const w = box(p, 1.8 - q * 0.3, 0.1, 0.5, 0xFFFFFF, k * (2.6 + q * 0.0), 0.8 + q * 0.32, -0.3, { r: 0.04, rz: k * (0.5 + q * 0.12) }); }
    tube(p, [V(-2.2, 0.2, 0), V(-2.6, 0.5, 0.2), V(-2.4, 0.8, -0.1), V(-2.7, 0.9, 0)], 0.08, pk); return { g, top: 5.4 }; };

  B.mansion = () => { const g = group(); // for @kuzinkristian: «особняк» — a big symmetric mansion: a central hall with white columns and a triangular gable, two wings, many lit windows, a fountain
    box(g, 2.4, 3.6, 2.6, 0xF4E8D8, 0, 1.8, -0.8); for (const k of [-1, 1]) { box(g, 1.6, 2.8, 2.2, 0xEADCC8, k * 2.0, 1.4, -0.8); box(g, 1.8, 0.2, 2.4, 0x5A4A6A, k * 2.0, 2.9, -0.8); for (const y of [0.9, 2.1]) win(g, k * 2.0, y, 0.31, 0.5, 0.6); }
    const gb = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 2.8, 3, 1), new THREE.MeshStandardMaterial({ color: 0x5A4A6A, roughness: 0.6 })); gb.rotation.set(PI / 2, 0, PI / 2); gb.scale.set(0.5, 1, 1); gb.position.set(0, 3.9, -0.8); gb.castShadow = true; g.add(gb);
    for (const x of [-0.9, -0.3, 0.3, 0.9]) cyl(g, 0.12, 0.14, 3.2, 0xFFFFFF, x, 1.6, 0.8); box(g, 2.6, 0.25, 0.6, 0xFFFFFF, 0, 3.3, 0.7);
    door(g, 0, 0, 0.51, 0.8, 1.6, 0x6A3A28); for (const x of [-0.7, 0.7]) win(g, x, 2.5, 0.51, 0.4, 0.6);
    cyl(g, 0.9, 1.0, 0.3, 0xF4F0E6, 0, 0.15, 2.3, { seg: 24 }); cyl(g, 0.75, 0.75, 0.05, 0x3AC8E8, 0, 0.32, 2.3, { glow: 0.4 }); cyl(g, 0.12, 0.12, 0.8, 0xF4F0E6, 0, 0.6, 2.3); return { g, top: 4.8 }; };

  B.squareMansion = () => { const g = group(); // for @1kr_amja.n0va_ss: «особняк, в форме квадрата, с бассейном» — a square two-storey cube mansion with glass corners, a roof terrace and a square pool in front
    box(g, 3.6, 3.6, 3.6, 0xF4F0E6, 0, 1.8, -0.7); box(g, 3.8, 0.2, 3.8, 0x3A3E48, 0, 3.7, -0.7);
    for (const y of [1.0, 2.7]) for (const x of [-1.0, 0, 1.0]) win(g, x, y, 1.11, 0.6, 0.8); door(g, 0, 0, 1.12, 0.8, 1.4, 0x3A3E48);
    for (const [x, z] of [[-1.8, 1.1], [1.8, 1.1], [-1.8, -2.5], [1.8, -2.5]]) box(g, 0.1, 3.6, 0.1, 0x3A3E48, x, 1.8, z);
    box(g, 3.6, 0.5, 0.06, 0xBFEFFF, 0, 4.05, 1.1, { transparent: 0.45 }); for (const x of [-1.0, 1.0]) cyl(g, 0.4, 0.4, 0.5, 0x3EA84A, x, 4.05, -0.7);
    pool(g, 0, 2.3, 2.6, 1.6); return { g, top: 4.6 }; };

  B.mosqueGreen = () => B.mosque(0x2AA88A, 0xFFFFFF, 2); // for @a.s.i.k.oo
  B.tower5000KG = () => flagTower(0x2A8AD8, 26, '5000', 'kg'); // for @nurtilekzumadilov14: «5000 этажей и флаг» (the Kyrgyz flag)

  B.pirateHouse = () => { const g = group(); // for @zasminasultanova: a pirate house — a wooden ship-house with a mast and a black skull flag, cannons, a treasure chest and a crow's nest
    box(g, 4.6, 1.8, 2.6, 0x7A4A2A, 0, 0.9, 0, { r: 0.2 }); cone(g, 1.3, 1.4, 0x7A4A2A, 2.9, 1.1, 0, { rz: -PI / 2, seg: 4, s: [1, 1, 1] });
    box(g, 2.2, 1.6, 2.2, 0x9A6A3A, -1.0, 2.6, 0); box(g, 2.4, 0.2, 2.4, 0x5A3A1A, -1.0, 3.5, 0); for (const x of [-1.6, -0.4]) win(g, x, 2.6, 1.11, 0.4, 0.4); door(g, 0.6, 0.2, 1.31, 0.7, 1.1, 0x3A2A1A);
    for (let q = 0; q < 4; q++) box(g, 4.4, 0.06, 0.06, 0x5A3A1A, 0, 0.4 + q * 0.4, 1.31);
    cyl(g, 0.1, 0.12, 5.6, 0x5A3A1A, 1.1, 3.6, 0); const sail = box(g, 0.05, 2.0, 2.2, 0xF4E8D0, 1.15, 4.4, 0, { ry: 0.1 }); cyl(g, 0.4, 0.3, 0.4, 0x5A3A1A, 1.1, 5.6, 0);
    box(g, 0.05, 0.8, 1.2, 0x1A1A22, 1.1, 6.6, -0.6); sph(g, 0.2, 0xFFFFFF, 1.13, 6.65, -0.6, { s: [0.3, 1, 1], seg: 10 });
    for (const x of [-1.0, 0.6]) { cyl(g, 0.15, 0.18, 0.8, 0x2A2A2A, x, 1.0, 1.4, { rx: PI / 2, metal: 0.6 }); }
    box(g, 0.8, 0.5, 0.5, 0x8A5A2A, -2.3, 0.25, 1.9); for (let q = 0; q < 5; q++) cyl(g, 0.1, 0.1, 0.04, 0xFFD32A, -2.5 + q * 0.12, 0.55, 1.9, { metal: 0.6, glow: 0.3 });
    return { g, top: 7.2 }; };

  B.bowHouse = () => { const g = group(); // for @varvarakurylo: «домик бантик розовый» — a pink round house with a giant shiny pink bow on the roof, ribbons down the walls, hearts in the windows
    cyl(g, 2.0, 2.2, 3.0, 0xFFD6E6, 0, 1.5, 0, { seg: 28 }); cone(g, 2.4, 1.0, 0xFF7AB0, 0, 3.5, 0, { seg: 28 });
    for (const a of [0, PI / 2, PI, -PI / 2]) box(g, 0.4, 3.0, 0.06, 0xFF4A90, Math.sin(a) * 2.05, 1.5, Math.cos(a) * 2.05, { ry: a });
    const bw = group(); bw.position.set(0, 4.4, 0); g.add(bw); sph(bw, 0.4, 0xFF4A90, 0, 0, 0, { seg: 14, rough: 0.3 });
    for (const k of [-1, 1]) { sph(bw, 0.9, 0xFF4A90, k * 1.0, 0.1, 0, { s: [1.1, 0.75, 0.45], rough: 0.3, rz: k * 0.3 }); cap(bw, 0.18, 1.0, 0xFF4A90, k * 0.5, -0.9, 0.1, { rz: k * 0.4, s: [1, 1, 0.4] }); }
    door(g, 0, 0, 2.18, 0.7, 1.2, 0xFFFFFF); for (const a of [-0.8, 0.8]) { win(g, Math.sin(a) * 2.06, 1.8, Math.cos(a) * 2.06, 0.5, 0.5, a); }
    heart(g, 0, 2.7, 2.1, 0.3, 0xFF4A90, 0.1); return { g, top: 5.4 }; };

  B.humanHouse = () => { const g = group(); // for @adil301017: «дом человека» — a giant friendly person standing tall: the legs are the ground floor, the shirt is the house with windows, a smiling face on top
    for (const k of [-1, 1]) { box(g, 0.9, 2.2, 1.0, 0x2A4A8A, k * 0.6, 1.1, 0); box(g, 1.0, 0.35, 1.3, 0x3A2A1A, k * 0.6, 0.18, 0.15); }
    box(g, 2.6, 2.8, 1.4, 0xE0394F, 0, 3.6, 0, { r: 0.3 }); for (const k of [-1, 1]) { cap(g, 0.4, 2.0, 0xE0394F, k * 1.7, 3.4, 0, { rz: k * 0.35 }); sph(g, 0.4, 0xF2C8A0, k * 2.1, 2.2, 0, { seg: 12 }); }
    for (const x of [-0.6, 0.6]) for (const y of [3.2, 4.2]) win(g, x, y, 0.71, 0.45, 0.45); door(g, 0, 0, 0.51, 0.7, 1.6, 0x6A4A2A);
    cyl(g, 0.35, 0.4, 0.4, 0xF2C8A0, 0, 5.2, 0); sph(g, 1.1, 0xF2C8A0, 0, 6.2, 0, { seg: 24 }); sph(g, 1.15, 0x3A2A1A, 0, 6.6, -0.2, { half: true, s: [1, 0.6, 1], seg: 20 });
    eyes(g, 0, 6.35, 0.95, 1.0, 0.38); tor(g, 0.35, 0.06, 0x8A2A2A, 0, 5.95, 1.0, { arc: PI, rz: PI }); return { g, top: 7.6 }; };

  B.goldfishHouse = () => { const g = group(); // for @sezim_zhanabai1: «золотой рыбный дом» — a shiny golden fish house with a little crown, big flowing fins and tail, a door in its side, bubbles
    const gd = 0xFFB020, o = { metal: 0.45, rough: 0.3 }; const f = group(); f.position.y = 2.6; g.add(f);
    sph(f, 1.9, gd, 0, 0, 0, { s: [1.35, 1, 0.85], ...o, seg: 28 }); for (const k of [-1, 1]) { tube(f, [V(-2.3, 0, 0), V(-3.2, k * 1.0, k * 0.2), V(-3.6, k * 1.7, 0)], 0.25, 0xFF8A1A); sph(f, 0.55, 0xFF8A1A, -3.6, k * 1.5, 0, { s: [0.5, 1, 0.3] }); }
    cone(f, 0.8, 1.2, 0xFF8A1A, 0, 2.0, 0, { s: [1, 1, 0.25] }); for (const k of [-1, 1]) cone(f, 0.5, 1.0, 0xFF8A1A, 0.3, -0.9, k * 1.4, { rx: k * 1.2, s: [1, 1, 0.3] });
    for (const k of [-1, 1]) { sph(f, 0.38, 0xFFFFFF, 1.85, 0.45, k * 0.75, { seg: 12 }); sph(f, 0.2, 0x1A1A22, 2.05, 0.45, k * 0.85, { seg: 10 }); }
    tor(f, 0.3, 0.07, 0xC85A1A, 2.5, -0.35, 0, { arc: PI, ry: PI / 2, rz: PI });
    const cr = group(); cr.position.set(0.6, 1.9, 0); f.add(cr); cyl(cr, 0.5, 0.45, 0.35, 0xFFE04A, 0, 0, 0, { metal: 0.7, glow: 0.3 }); for (let q = 0; q < 5; q++) cone(cr, 0.1, 0.3, 0xFFE04A, Math.cos(q * 1.26) * 0.45, 0.3, Math.sin(q * 1.26) * 0.45, { metal: 0.7 });
    door(f, 0.2, -1.4, 1.55, 0.7, 1.1, 0xC85A1A, 0, -0.35); for (const x of [-0.9, 0.9]) win(f, x, 0.1, 1.55, 0.4, 0.4);
    for (const x of [-0.6, 0.6]) cyl(g, 0.15, 0.2, 1.0, 0xC8A060, x, 0.5, 0); for (let q = 0; q < 4; q++) sph(g, 0.14 + q * 0.04, 0xFFFFFF, 2.8 + Math.sin(q) * 0.2, 3.4 + q * 0.5, 0, { transparent: 0.5, seg: 8 });
    return { g, top: 5.4 }; };

  B.clownfishHouse = () => { const g = group(); // for @luna.griffindor: «рыбу клоуна» — a big orange clownfish house with white black-edged stripes, round fins, a door in its side, sitting in a pink anemone
    const or = 0xFF7A1A, wh = 0xFFFFFF, bk = 0x1A1A22; const f = group(); f.position.y = 3.0; g.add(f);
    sph(f, 1.9, or, 0, 0, 0, { s: [1.45, 1, 0.8], seg: 28, rough: 0.45 });
    for (const [x, w] of [[1.25, 0.5], [-0.15, 0.6], [-1.55, 0.42]]) { const r = 1.9 * Math.sqrt(Math.max(0.05, 1 - (x / (1.9 * 1.45)) ** 2));
      cyl(f, r * 1.02 + 0.03, r * 1.02 + 0.03, w, wh, x, 0, 0, { rz: PI / 2, s: [1, 1, 0.8], seg: 26 }); for (const d of [-1, 1]) cyl(f, r * 1.02 + 0.05, r * 1.02 + 0.05, 0.08, bk, x + d * w / 2, 0, 0, { rz: PI / 2, s: [1, 1, 0.8], seg: 26 }); }
    for (const k of [-1, 1]) { sph(f, 0.8, or, -3.1, k * 0.75, 0, { s: [0.7, 1, 0.25] }); tor(f, 0.62, 0.07, bk, -3.15, k * 0.75, 0, { s: [0.7, 1, 1] }); }
    sph(f, 0.75, or, -0.2, 1.75, 0, { s: [1.5, 0.7, 0.25] }); for (const k of [-1, 1]) sph(f, 0.55, or, 0.6, -0.9, k * 1.45, { s: [1, 0.6, 0.3] });
    for (const k of [-1, 1]) { sph(f, 0.4, wh, 2.25, 0.45, k * 0.72, { seg: 12 }); sph(f, 0.22, bk, 2.45, 0.45, k * 0.8, { seg: 10 }); }
    tor(f, 0.28, 0.07, 0xC84A1A, 2.7, -0.4, 0, { arc: PI, ry: PI / 2, rz: PI });
    door(f, -0.15, -1.35, 1.55, 0.6, 1.0, 0x8A3A12, 0, -0.35); for (const x of [-0.9, 0.75]) win(f, x, 0.35, 1.52, 0.38, 0.38);
    cyl(g, 1.9, 2.1, 0.5, 0xE86AA8, 0, 0.25, 0, { seg: 24 }); for (let q = 0; q < 26; q++) { const a = q * 2.4, r = 0.6 + (q % 5) * 0.35; cap(g, 0.13, 0.7 + (q % 3) * 0.3, q % 2 ? 0xFF8AC8 : 0xFFB0D8, Math.cos(a) * r, 1.0, Math.sin(a) * r, { rz: Math.cos(a) * 0.4, rx: -Math.sin(a) * 0.4 }); }
    for (let q = 0; q < 4; q++) sph(g, 0.14 + q * 0.04, 0xFFFFFF, 3.2 + Math.sin(q) * 0.2, 3.9 + q * 0.5, 0, { transparent: 0.5, seg: 8 });
    return { g, top: 5.4 }; };

  B.mashaBear = () => { const g = group(); // for @myrzaika.askva: the house from the girl-and-bear cartoon — a log cabin with a green roof, a porch, a little girl in a pink headscarf and a big brown bear waving
    for (let q = 0; q < 8; q++) cyl(g, 0.22, 0.22, 4.2, q % 2 ? 0xA06A3A : 0x8A5A2E, 0, 0.22 + q * 0.38, -0.7, { rz: PI / 2 }); for (const k of [-1, 1]) box(g, 0.1, 3.0, 2.8, 0x8A5A2E, k * 2.0, 1.5, -0.7);
    const rf = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, 4.8, 3, 1), new THREE.MeshStandardMaterial({ color: 0x3E8A4A, roughness: 0.7 })); rf.rotation.set(PI / 2, 0, PI / 2); rf.scale.set(0.6, 1, 1); rf.position.set(0, 3.6, -0.7); rf.castShadow = true; g.add(rf);
    door(g, 0, 0, 0.72, 0.8, 1.5, 0x5A3A1A); for (const x of [-1.3, 1.3]) win(g, x, 1.7, 0.72, 0.55, 0.55); box(g, 4.4, 0.15, 1.2, 0xA06A3A, 0, 0.08, 1.2);
    const bear = group(); bear.position.set(1.9, 0, 2.1); bear.rotation.y = -0.4; g.add(bear); const br = 0x7A4A2A;
    sph(bear, 0.9, br, 0, 1.1, 0, { s: [1, 1.2, 0.9] }); sph(bear, 0.6, br, 0, 2.4, 0, { seg: 16 }); sph(bear, 0.25, 0xC8A07A, 0, 2.3, 0.55, { seg: 10 }); sph(bear, 0.08, 0x1A1A22, 0, 2.38, 0.78, { seg: 6 });
    for (const k of [-1, 1]) { sph(bear, 0.22, br, k * 0.45, 2.9, 0, { seg: 10 }); sph(bear, 0.08, 0x1A1A22, k * 0.2, 2.55, 0.5, { seg: 6 }); cap(bear, 0.25, 0.6, br, k * 0.35, 0.3, 0.1); }
    cap(bear, 0.22, 0.8, br, -0.9, 1.4, 0.1, { rz: -0.5 }); cap(bear, 0.22, 0.8, br, 0.95, 2.1, 0.1, { rz: 2.6 });
    const m = group(); m.position.set(-1.6, 0, 2.2); g.add(m); cone(m, 0.5, 1.0, 0xFF6FA8, 0, 0.5, 0); sph(m, 0.32, 0xF2C8A0, 0, 1.25, 0, { seg: 14 }); sph(m, 0.36, 0xFF4A90, 0, 1.35, -0.05, { half: true, seg: 14 });
    cone(m, 0.15, 0.3, 0xFF4A90, 0, 1.15, -0.3, { rx: 0.8 }); eyes(m, 0, 1.3, 0.28, 0.5, 0.2); return { g, top: 4.8 }; };

  B.richVilla = () => { const g = group(); // for @jmdncjemnc: «двухэтажный дом с 6-метровым потолком и богатый» — a tall two-storey villa with huge windows, gold trim, columns, a chandelier glowing inside
    box(g, 4.6, 5.2, 3.0, 0xFFF6E8, 0, 2.6, -0.6); box(g, 4.9, 0.3, 3.3, 0xFFC83A, 0, 5.35, -0.6, { metal: 0.6 }); box(g, 4.7, 0.15, 3.1, 0xFFC83A, 0, 2.6, -0.6, { metal: 0.6 });
    for (const x of [-1.5, 1.5]) { win(g, x, 1.4, 0.91, 1.0, 2.0); win(g, x, 4.0, 0.91, 1.0, 2.0); } for (const x of [-0.6, 0.6]) cyl(g, 0.15, 0.17, 5.2, 0xFFFFFF, x, 2.6, 1.1);
    door(g, 0, 0, 0.91, 0.8, 2.0, 0xFFC83A); win(g, 0, 4.0, 0.91, 0.6, 1.6); sph(g, 0.35, 0xFFE3A0, 0, 4.4, 0.6, { glow: 2.5, seg: 12 });
    box(g, 4.0, 0.2, 1.6, 0xE8E2D6, 0, 0.1, 1.9); for (const x of [-1.6, 1.6]) { box(g, 0.5, 0.5, 0.5, 0xFFC83A, x, 0.45, 2.3, { metal: 0.6 }); sph(g, 0.3, 0x3EA84A, x, 0.95, 2.3, { seg: 10 }); }
    return { g, top: 5.8 }; };

  B.mountainHouse = () => { const g = group(); // for @abdrxmnvvvaaa_15: «дом гора» — a rocky mountain with a snowy peak, a house door and windows cut into its side, a little path and pine trees
    cone(g, 3.0, 5.6, 0x7A8290, 0, 2.8, 0, { seg: 7, flat: true }); cone(g, 1.1, 1.7, 0xF4F8FF, 0, 4.85, 0, { seg: 7, flat: true }); cone(g, 2.0, 3.2, 0x8A92A0, 1.6, 1.6, -0.8, { seg: 6, flat: true });
    door(g, 0, 0, 2.55, 0.8, 1.3, 0x6A4422, 0, -0.5); for (const [x, y, z] of [[-0.8, 1.9, 2.0], [0.8, 1.9, 2.0], [0, 3.0, 1.5]]) win(g, x, y, z, 0.4, 0.4);
    for (const [x, z] of [[-2.4, 1.8], [2.4, 2.0], [-2.6, -0.4]]) { cyl(g, 0.1, 0.1, 0.5, 0x6A4422, x, 0.25, z); cone(g, 0.5, 1.4, 0x2E7A3A, x, 1.1, z); }
    for (let q = 0; q < 4; q++) box(g, 0.6, 0.06, 0.4, 0xC8C0B0, 0, 0.03, 2.9 + q * 0.5); return { g, top: 6.0 }; };

  B.patrickHouse = () => { const m = B.patrick(); const g = m.g; // for @orunbaevaaibiike16: «дом Патрика» — the brown rock house, and its owner standing next to it: a pink starfish in green-and-purple flower shorts
    const p = group(); p.position.set(2.0, 0, 1.8); p.rotation.y = -0.4; g.add(p); starSolid(p, 1.3, 0.6, 0xFF8AB0, 0, 1.6, 0); box(p, 1.4, 0.5, 0.7, 0x7CE38B, 0, 0.9, 0.05);
    for (const x of [-0.35, 0.35]) sph(p, 0.12, 0xB48AF2, x, 0.95, 0.42, { seg: 8 }); eyes(p, 0, 2.1, 0.32, 0.8, 0.25); tor(p, 0.25, 0.05, 0x8A1A3A, 0, 1.75, 0.33, { arc: PI, rz: PI });
    return { g, top: Math.max(m.top, 3.2) }; };

  B.stadium = () => { const g = group(); // for @maks_rodina15: «большой дом в виде стадиона» — an oval football stadium: stands all round, a green pitch with white lines, goals, floodlights and a scoreboard
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 2.5, 1.4, 40, 1, true), new THREE.MeshStandardMaterial({ color: 0xE0394F, roughness: 0.6, side: THREE.DoubleSide })); ring.scale.set(1, 1, 0.75); ring.position.y = 0.7; ring.castShadow = true; g.add(ring);
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.0, 1.3, 40, 1, true), new THREE.MeshStandardMaterial({ color: 0xF4F4F4, roughness: 0.6, side: THREE.DoubleSide })); inner.scale.set(1, 1, 0.75); inner.position.y = 0.72; g.add(inner);
    box(g, 3.4, 0.08, 2.2, 0x3EA84A, 0, 0.12, 0); box(g, 0.04, 0.09, 2.2, 0xFFFFFF, 0, 0.13, 0); tor(g, 0.35, 0.03, 0xFFFFFF, 0, 0.14, 0, { rx: PI / 2 });
    for (const k of [-1, 1]) { box(g, 0.08, 0.4, 0.8, 0xFFFFFF, k * 1.6, 0.3, 0); for (const z of [-1, 1]) { cyl(g, 0.06, 0.06, 3.2, 0xB8BEC8, k * 2.4, 1.6, z * 1.6); box(g, 0.6, 0.35, 0.1, 0xFFF8D0, k * 2.4, 3.2, z * 1.6, { glow: 2 }); } }
    box(g, 1.6, 0.7, 0.1, 0x1A1D44, 0, 2.0, -2.0); plate(g, '2 : 1', 0, 2.0, -1.94, 1.4, 0.55, '#1A1D44', '#FFD36E'); cyl(g, 0.06, 0.06, 1.0, 0x3A3E48, 0, 1.2, -2.0);
    door(g, 0, 0, 1.95, 0.7, 0.9, 0x1A1D44); return { g, top: 3.6 }; };

  B.pandaHouse = () => { const g = group(); // for @aaa240989: «дом банда» — read as a panda: a round white panda house with black ears, eye patches and arms, hugging bamboo
    sph(g, 2.0, 0xFFFFFF, 0, 1.9, 0, { s: [1, 0.95, 0.9], seg: 28 }); sph(g, 1.4, 0xFFFFFF, 0, 4.0, 0.2, { seg: 24 });
    for (const k of [-1, 1]) { sph(g, 0.45, 0x1A1A22, k * 1.0, 5.1, 0.1, { seg: 12 }); sph(g, 0.38, 0x1A1A22, k * 0.5, 4.1, 1.35, { s: [0.8, 1, 0.4], rz: k * 0.4, seg: 12 }); sph(g, 0.14, 0xFFFFFF, k * 0.5, 4.15, 1.5, { seg: 8 });
      cap(g, 0.45, 1.2, 0x1A1A22, k * 1.6, 2.4, 0.7, { rz: k * 0.8, rx: 0.5 }); cap(g, 0.5, 0.6, 0x1A1A22, k * 0.9, 0.4, 0.9, { rx: PI / 2 }); }
    sph(g, 0.15, 0x1A1A22, 0, 3.8, 1.55, { seg: 8 }); tor(g, 0.2, 0.05, 0x1A1A22, 0, 3.55, 1.5, { arc: PI, rz: PI });
    door(g, 0, 0.2, 1.75, 0.7, 1.1, 0x3EA84A, 0, -0.2); for (let q = 0; q < 3; q++) { cyl(g, 0.1, 0.1, 3.0, 0x6AB84A, 2.2 + q * 0.3, 1.5, 0.8 - q * 0.3); box(g, 0.5, 0.04, 0.2, 0x3EA84A, 2.4 + q * 0.3, 2.6 - q * 0.4, 0.8 - q * 0.3, { rz: 0.5 }); }
    return { g, top: 5.6 }; };

  B.jaxHouse = () => { const g = group(); // for @kopshevaiaiana: the tall purple rabbit from the digital circus show — purple body, long ears, a toothy grin, yellow overalls; his body is the house
    const pu = 0x8A6AD8; cap(g, 1.4, 2.4, pu, 0, 2.6, 0); box(g, 2.6, 1.6, 2.4, 0xFFD32A, 0, 1.3, 0, { r: 0.4 }); for (const k of [-1, 1]) box(g, 0.3, 1.4, 0.1, 0xFFD32A, k * 0.6, 2.6, 1.3, { rz: k * 0.15 });
    sph(g, 1.3, pu, 0, 5.0, 0.1, { s: [1, 1.05, 0.95], seg: 24 }); for (const k of [-1, 1]) { cap(g, 0.35, 2.4, pu, k * 0.6, 7.2, -0.1, { rz: k * 0.18 }); cap(g, 0.2, 2.0, 0xE8D0F8, k * 0.6, 7.2, 0.1, { rz: k * 0.18 }); }
    sph(g, 0.8, 0xE8D0F8, 0, 4.6, 1.0, { s: [1, 0.7, 0.5], seg: 16 }); box(g, 1.2, 0.35, 0.1, 0xFFF8C8, 0, 4.4, 1.38); for (let q = 0; q < 5; q++) box(g, 0.02, 0.35, 0.11, 0xC8B890, -0.48 + q * 0.24, 4.4, 1.39);
    for (const k of [-1, 1]) { sph(g, 0.3, 0xFFFFFF, k * 0.45, 5.4, 1.05, { s: [1, 0.7, 0.5], seg: 12 }); sph(g, 0.13, 0xFFD32A, k * 0.45, 5.35, 1.2, { seg: 8 }); cap(g, 0.25, 1.4, pu, k * 1.6, 2.6, 0.2, { rz: k * 0.4 }); }
    door(g, 0, 0.1, 1.21, 0.7, 1.1, 0x6A4AA8); for (const x of [-0.8, 0.8]) win(g, x, 1.3, 1.21, 0.35, 0.35); return { g, top: 8.6 }; };

  B.ladybugHouse = () => { const g = group(); // for @siyazbekova_anel: a spotted-heroine house — a red dome with black spots and a black stripe like a ladybug's wings, a little Eiffel tower beside it, a yo-yo on top
    sph(g, 2.5, 0xE0202E, 0, 0.3, 0, { half: true, s: [1, 1.15, 1], seg: 32 }); box(g, 0.12, 2.9, 5.0, 0x1A1A22, 0, 1.6, 0, { rx: 0 });
    for (const [a, b] of [[0.5, 0.5], [-0.6, 0.7], [1.0, 1.1], [-1.1, 1.0], [0.3, 1.5], [-0.4, 1.4], [1.3, 0.3], [-1.3, 0.4]]) { const r = 2.5, x = Math.sin(a) * Math.cos(b - 1) * r, y = 0.3 + Math.cos(Math.abs(a)) * Math.sin(b) * r * 1.0; sph(g, 0.32, 0x1A1A22, x, Math.max(0.6, y), Math.sqrt(Math.max(0, r * r - x * x - (y - 0.3) * (y - 0.3) / 1.3)) * 0.98, { s: [1, 1, 0.3], seg: 10 }); }
    door(g, 0.7, 0.3, 2.3, 0.6, 1.0, 0x1A1A22, -0.25); sph(g, 0.45, 0xE0202E, 0, 3.4, 0, { seg: 14 }); sph(g, 0.12, 0x1A1A22, 0.25, 3.55, 0.3, { seg: 6 });
    const t = group(); t.position.set(-2.4, 0, 1.6); g.add(t); for (let q = 0; q < 4; q++) cyl(t, 0.08, 0.08, 3.4, 0x6A5A4A, Math.cos(q * PI / 2 + PI / 4) * 0.35, 1.7, Math.sin(q * PI / 2 + PI / 4) * 0.35, { rz: Math.cos(q * PI / 2 + PI / 4) * 0.2, rx: -Math.sin(q * PI / 2 + PI / 4) * 0.2 });
    box(t, 0.9, 0.08, 0.9, 0x6A5A4A, 0, 1.2, 0); box(t, 0.5, 0.08, 0.5, 0x6A5A4A, 0, 2.4, 0); cone(t, 0.15, 0.8, 0x6A5A4A, 0, 3.7, 0, { seg: 4 }); return { g, top: 4.0 }; };

  B.zombieHouse = () => { const g = group(); // for @sittu_box: «зомби апокалипсис» — a shabby boarded-up house with green slime, a crooked fence, a survivor's sign, and three cartoon zombies shuffling up with arms out
    box(g, 4.0, 2.8, 3.0, 0x7A7A6A, 0, 1.4, -0.8, { rz: 0.02 }); cone(g, 3.0, 1.5, 0x4A3A3A, 0, 3.5, -0.8, { seg: 4, ry: PI / 4, rz: 0.05 });
    for (const x of [-1.2, 1.2]) { win(g, x, 1.6, 0.71, 0.6, 0.6); for (const r of [-0.6, 0.6]) box(g, 0.9, 0.12, 0.05, 0x8A5A34, x, 1.6, 0.76, { rz: r }); }
    door(g, 0, 0, 0.71, 0.8, 1.4, 0x4A3A2A); plate(g, 'ВЫЖИВШИЕ', 0, 2.55, 0.73, 2.2, 0.4, '#2A2A2A', '#7CE38B'); sph(g, 0.5, 0x7CE38B, 1.6, 2.6, 0.72, { s: [1, 0.6, 0.1], glow: 0.6, seg: 10 });
    for (let q = 0; q < 7; q++) box(g, 0.12, 0.8 + (q % 3) * 0.2, 0.08, 0x8A6A44, -2.4 + q * 0.8, 0.4, 2.6, { rz: (q % 2 ? 0.15 : -0.12) });
    const zom = (x, z, ry, s) => { const f = group(); f.position.set(x, 0, z); f.rotation.y = ry; f.scale.setScalar(s); g.add(f);
      for (const k of [-1, 1]) cyl(f, 0.15, 0.15, 0.9, 0x4A3A6A, k * 0.2, 0.45, 0); box(f, 0.8, 0.9, 0.45, 0x6A8A5A, 0, 1.35, 0, { rz: 0.1 }); for (const k of [-1, 1]) cap(f, 0.12, 0.7, 0x7CB86A, k * 0.35, 1.6, 0.4, { rx: PI / 2 });
      sph(f, 0.35, 0x7CB86A, 0.05, 2.1, 0, { seg: 14 }); for (const k of [-1, 1]) sph(f, 0.09, 0xFFF04A, k * 0.13, 2.15, 0.3, { glow: 1, seg: 8 }); };
    zom(-1.8, 3.2, 0.5, 1.0); zom(0.4, 3.5, 0.0, 1.1); zom(2.0, 3.1, -0.4, 0.95); return { g, top: 4.4 }; };

  B.burgerHouse = () => { const g = group(); // for @aygerim.14_21: «дом в виде бургера» — a giant burger: a sesame bun, cheese dripping, lettuce, tomato, a patty with the door, a flag on a toothpick
    cyl(g, 2.4, 2.2, 0.9, 0xE8A04A, 0, 0.45, 0, { seg: 32 }); cyl(g, 2.5, 2.5, 1.0, 0x6A3A1A, 0, 1.4, 0, { seg: 32 });
    const ch = box(g, 4.6, 0.12, 4.6, 0xFFC82A, 0, 1.95, 0, { ry: 0.3 }); for (let q = 0; q < 10; q++) tor(g, 2.45, 0.12, 0x5AC84A, 0, 2.08, 0, { rx: PI / 2, rz: q * 0.6, s: [1, 1, 0.6] });
    for (let q = 0; q < 4; q++) cyl(g, 0.8, 0.8, 0.2, 0xE0302A, Math.cos(q * PI / 2 + 0.4) * 1.3, 2.25, Math.sin(q * PI / 2 + 0.4) * 1.3, { seg: 18 });
    sph(g, 2.5, 0xE8A04A, 0, 2.35, 0, { half: true, s: [1, 0.7, 1], seg: 32 }); for (let q = 0; q < 22; q++) { const a = q * 2.4, r = 0.4 + (q % 5) * 0.4; const y = 2.35 + Math.sqrt(Math.max(0, 6.25 - r * r)) * 0.7; sph(g, 0.08, 0xFFF4D0, Math.cos(a) * r, y, Math.sin(a) * r, { s: [1, 0.5, 1.6], seg: 6 }); }
    door(g, 0, 0.92, 2.5, 0.7, 0.95, 0xFFC82A); for (const a of [-0.9, 0.9]) win(g, Math.sin(a) * 2.5, 1.4, Math.cos(a) * 2.5, 0.4, 0.35, a);
    cyl(g, 0.04, 0.04, 1.6, 0xE8D8A8, 0, 4.4, 0); box(g, 0.05, 0.5, 0.8, 0xE0302A, 0, 4.9, 0.4); return { g, top: 5.4 }; };

  B.caracalCat = () => { const g = group(); // for @kuznetsova.zlatyla (second time asking): a house like the cat in her photo — a sandy-ginger cat with huge pointed ears with black tufts, a pale muzzle and a grumpy little face
    const m = K.cat(0xC8884A, 0xF4E2C8, 1.0, 0xA86A30); door(m.g, 0, 0.1, 1.45, 0.6, 1.0, 0x8A5A34, 0, -0.3); m.g.traverse(() => {});
    for (const k of [-1, 1]) { cone(m.g, 0.55, 1.8, 0xC8884A, k * 0.9, 5.7, 0.2, { rz: -k * 0.25 }); cone(m.g, 0.32, 1.2, 0xF4D8C0, k * 0.88, 5.6, 0.35, { rz: -k * 0.25 }); for (let q = 0; q < 3; q++) cone(m.g, 0.05, 0.6, 0x1A1A22, k * (1.1 + q * 0.06), 6.8, 0.2, { rz: -k * (0.2 + q * 0.15) }); }
    return { g: m.g, top: 7.2 }; };

  B.sandyDome = () => { const g = group(); // for @zubalzatn: the squirrel's air dome from the bottom of the sea — a glass dome with an oak tree and a picnic table inside, and the squirrel in her white diving suit with a glass helmet
    cyl(g, 2.8, 2.9, 0.3, 0xE8D29A, 0, 0.15, 0, { seg: 32 }); sph(g, 2.7, 0xDFF8FF, 0, 0.3, 0, { half: true, seg: 32, transparent: 0.28, rough: 0.05 }); tor(g, 2.7, 0.12, 0xB8BEC8, 0, 0.35, 0, { rx: PI / 2, metal: 0.6 });
    cyl(g, 0.3, 0.45, 1.8, 0x7A4A2A, -0.6, 1.2, -0.6); for (const [x, y, z, r] of [[-0.6, 2.4, -0.6, 0.9], [-1.2, 2.1, -0.2, 0.6], [0.0, 2.2, -0.9, 0.6]]) sph(g, r, 0x4AA84A, x, y, z, { seg: 14 });
    box(g, 1.0, 0.1, 0.6, 0x8A5A34, 0.9, 0.75, 0.2); for (const k of [-1, 1]) box(g, 0.08, 0.45, 0.5, 0x8A5A34, 0.9 + k * 0.4, 0.5, 0.2);
    door(g, 0, 0.3, 2.66, 0.7, 1.1, 0xB8BEC8, 0, -0.35); cyl(g, 0.5, 0.5, 0.5, 0xB8BEC8, 0, 0.8, 2.6, { rx: PI / 2 });
    const s = group(); s.position.set(2.2, 0, 2.2); s.rotation.y = -0.5; g.add(s); box(s, 0.8, 1.1, 0.5, 0xFFFFFF, 0, 1.0, 0, { r: 0.15 }); for (const k of [-1, 1]) { cyl(s, 0.15, 0.15, 0.5, 0xFFFFFF, k * 0.22, 0.25, 0); cap(s, 0.12, 0.6, 0xFFFFFF, k * 0.5, 1.1, 0, { rz: k * 0.4 }); }
    sph(s, 0.32, 0x9A6A3A, 0, 1.85, 0, { seg: 12 }); sph(s, 0.48, 0xDFF8FF, 0, 1.85, 0, { seg: 16, transparent: 0.35 }); sph(s, 0.1, 0xFF6F8A, 0.2, 2.05, 0.15, { seg: 8 });
    tube(s, [V(0, 0.9, -0.3), V(0.2, 1.6, -0.7), V(0, 2.2, -0.6)], 0.15, 0x9A6A3A); return { g, top: 3.4 }; };
}
