// UNDERWATER CITY, SERIES 2 HOUSES — the orders from the comments under underwater series 1.
// Same rules as models.js: front faces +z, base at y = 0, footprint about 5 x 5, each returns { g, top }.
export function makeModelsU2(THREE, K, B, live) {
  const { box, cyl, sph, cone, tor, cap, win, door, bulbs, plate, cottage, group, shape3, heart, spin, canvasTex } = K;
  const flag = B._flag, wrap = B._wrap, recolor = B._recolor, castle = B._castle, flagTower = B._flagTower;
  const PI = Math.PI;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const tube = (p, pts, r, c, o = {}) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, r, 10), new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, emissive: o.glow ? c : 0x000000, emissiveIntensity: o.glow || 0 })); m.castShadow = true; p.add(m); return m; };
  const tex = (draw, w = 256, h = 256, rep = [1, 1]) => { const t = canvasTex(w, h, draw); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); return t; };
  let sd = 5; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);

  // ======================= the first house =======================
  B.spongeHouse = () => { const g = group(); // for @blt3tr__: a house shaped like the cheerful yellow sea sponge — square and holey, big blue eyes, a wide smile, a white shirt, a red tie, brown shorts
    const holes = tex((c, w, h) => { c.fillStyle = '#FFE23A'; c.fillRect(0, 0, w, h); c.fillStyle = '#C8B420'; for (let q = 0; q < 26; q++) { c.beginPath(); c.ellipse(rnd() * w, rnd() * h, 6 + rnd() * 12, 5 + rnd() * 10, 0, 0, 7); c.fill(); } });
    const body = group(); body.position.y = 1.7; g.add(body);
    box(body, 3.8, 3.4, 2.4, 0xFFFFFF, 0, 1.0, 0, { map: holes });
    box(g, 3.84, 0.55, 2.44, 0xFFFFFF, 0, 1.45, 0); box(g, 3.84, 0.9, 2.44, 0x8A5A2A, 0, 0.75, 0); for (const x of [-1.3, -0.4, 0.4, 1.3]) box(g, 0.25, 0.1, 0.02, 0x1A1A22, x, 0.95, 1.23);
    for (const sx of [-1, 1]) { cyl(g, 0.16, 0.16, 0.55, 0xFFE23A, sx * 0.8, 0.0 + 0.27, 0.3); box(g, 0.5, 0.28, 0.8, 0x1A1A22, sx * 0.8, 0.14, 0.5); }
    cone(g, 0.22, 0.6, 0xE0202E, 0, 1.3, 1.25, { seg: 4, rx: PI, ry: PI / 4 }); for (const sx of [-1, 1]) cone(g, 0.3, 0.25, 0xFFFFFF, sx * 0.3, 1.62, 1.24, { seg: 3, rx: PI / 2 });
    for (const sx of [-1, 1]) { sph(body, 0.6, 0xFFFFFF, sx * 0.75, 1.7, 1.15, { seg: 18, s: [1, 1, 0.5] }); sph(body, 0.3, 0x3A8AD8, sx * 0.7, 1.65, 1.4, { seg: 14, s: [1, 1, 0.4] }); sph(body, 0.14, 0x1A1A22, sx * 0.7, 1.65, 1.5, { seg: 10, s: [1, 1, 0.4] });
      for (let k = 0; k < 3; k++) box(body, 0.05, 0.25, 0.04, 0x1A1A22, sx * 0.75 + (k - 1) * 0.25, 2.4, 1.16, { rz: (k - 1) * 0.3 }); }
    sph(body, 0.22, 0xFFE23A, 0, 1.2, 1.25, { seg: 10, s: [1, 1, 1.6] });
    tor(body, 0.9, 0.09, 0x8A2A1A, 0, 0.85, 1.21, { arc: PI, rz: PI }); for (const sx of [-1, 1]) box(body, 0.26, 0.24, 0.04, 0xFFFFFF, sx * 0.16, 0.0 + 0.9 - 0.95 + 0.0, 1.22);
    door(g, 0, 1.95, 1.21, 0.6, 0.9, 0xC8A060); for (const sx of [-1, 1]) win(g, sx * 1.4, 3.0, 1.21, 0.35, 0.35);
    for (const sx of [-1, 1]) { cap(g, 0.13, 0.9, 0xFFE23A, sx * 2.25, 2.6, 0.2, { rz: sx * 0.9 }); cyl(g, 0.22, 0.18, 0.3, 0xFFFFFF, sx * 2.0, 2.85, 0.2, { rz: sx * 0.9 }); }
    for (let q = 0; q < 6; q++) sph(g, 0.15 + q * 0.03, 0xFFFFFF, 1.6 + Math.sin(q) * 0.3, 4.6 + q * 0.5, 0.2, { seg: 8, transparent: 0.5 });
    return { g, top: 5.0 }; };

  // ======================= the orders =======================
  B.ironManHouse = () => { const g = group(); // for @marchixxs: an armoured hero's house — red and gold plates, a helmet with glowing eye slits on the roof, a glowing round reactor over the door
    const red = 0xB81E28, gold = 0xF2B83A;
    box(g, 4.0, 3.2, 3.2, red, 0, 1.6, 0, { metal: 0.6, rough: 0.35, r: 0.25 }); for (const y of [0.8, 2.4]) box(g, 4.05, 0.18, 3.25, gold, 0, y, 0, { metal: 0.7, rough: 0.3 });
    for (const sx of [-1, 1]) box(g, 0.9, 3.0, 0.1, gold, sx * 1.4, 1.6, 1.62, { metal: 0.7, rough: 0.3 });
    cyl(g, 0.45, 0.45, 0.1, 0xBFF4FF, 0, 2.6, 1.62, { rx: PI / 2, glow: 3 }); tor(g, 0.5, 0.07, 0x8A8E98, 0, 2.6, 1.63, { metal: 0.8 });
    door(g, 0, 0, 1.61, 0.8, 1.6, 0x3A3E48);
    const h = group(); h.position.set(0, 3.2, 0.1); g.add(h);
    sph(h, 1.35, red, 0, 1.25, 0, { s: [0.95, 1.15, 1], seg: 24, metal: 0.6, rough: 0.35 });
    box(h, 1.6, 1.4, 0.4, gold, 0, 1.15, 1.12, { r: 0.18, metal: 0.7, rough: 0.3 }); box(h, 0.9, 0.5, 0.42, gold, 0, 0.45, 1.05, { r: 0.12, metal: 0.7, rough: 0.3 });
    for (const sx of [-1, 1]) box(h, 0.5, 0.1, 0.05, 0xDFFBFF, sx * 0.38, 1.4, 1.34, { glow: 3, rz: sx * 0.12 });
    box(h, 0.5, 0.05, 0.05, 0x3A3E48, 0, 0.6, 1.27);
    return { g, top: 6.4 }; };

  B.spiderHouse = () => { const g = group(); // for @abdyganykochkorbekov: a web-slinger hero's house — red walls with a black web pattern, blue sides, a mask face with big white eyes on the roof, a web between two posts
    const web = (bg) => tex((c, w, h) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = '#1A1A22'; c.lineWidth = 3; const cx = w / 2, cy = h / 2;
      for (let q = 0; q < 12; q++) { const a = q / 12 * PI * 2; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * w, cy + Math.sin(a) * w); c.stroke(); }
      for (let r = 18; r < w; r += 22) { c.beginPath(); for (let q = 0; q <= 12; q++) { const a = q / 12 * PI * 2; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; q ? c.quadraticCurveTo(cx + Math.cos(a - PI / 12) * r * 0.85, cy + Math.sin(a - PI / 12) * r * 0.85, x, y) : c.moveTo(x, y); } c.stroke(); } });
    const rw = web('#D8203A'); box(g, 4.0, 3.0, 3.0, 0xFFFFFF, 0, 1.5, 0, { map: rw }); for (const sx of [-1, 1]) box(g, 0.1, 3.0, 3.0, 0x1F4AB8, sx * 2.02, 1.5, 0);
    door(g, 0, 0, 1.51, 0.8, 1.4, 0x1F4AB8); for (const sx of [-1, 1]) win(g, sx * 1.2, 1.8, 1.51, 0.55, 0.55);
    const h = group(); h.position.set(0, 3.0, 0); g.add(h); sph(h, 1.6, 0xFFFFFF, 0, 0.9, 0, { s: [1, 1.15, 0.95], seg: 24, map: web('#D8203A') });
    for (const sx of [-1, 1]) { const e = group(); e.position.set(sx * 0.62, 1.2, 1.36); e.rotation.set(0, sx * 0.35, sx * -0.45); h.add(e); sph(e, 0.55, 0x1A1A22, 0, 0, 0, { s: [1, 0.62, 0.25], seg: 16 }); sph(e, 0.46, 0xFFFFFF, 0, 0, 0.06, { s: [1, 0.6, 0.25], seg: 16, glow: 0.3 }); }
    for (const sx of [-1, 1]) cyl(g, 0.06, 0.06, 2.4, 0xB0B4C0, sx * 2.4, 1.2, 1.9);
    for (let q = 0; q < 7; q++) { const a = q / 6 * PI; box(g, 0.02, 2.2, 0.02, 0xFFFFFF, Math.cos(a) * 1.1 * 0 + (q - 3) * 0.7, 1.4, 1.9, { rz: (q - 3) * 0.35 }); }
    for (const y of [0.9, 1.6, 2.2]) box(g, 4.8, 0.02, 0.02, 0xFFFFFF, 0, y, 1.9);
    return { g, top: 6.0 }; };

  B.iceCastle = () => { const g = group(); // for @s.s.swim7's friend: an ice queen's castle — translucent blue ice towers with pointed spires, a big snowflake, and the ice queen in a light blue dress with a platinum braid
    const ice = 0xBFE8FF, ice2 = 0x8AD0F8, o = { transparent: 0.82, rough: 0.1, glow: 0.25 };
    box(g, 5.2, 0.25, 5.0, 0xEAF6FF, 0, 0.12, 0); box(g, 3.0, 3.2, 2.4, ice, 0, 1.6, -0.6, o); cone(g, 1.6, 2.6, ice2, 0, 4.5, -0.6, { ...o, seg: 6 });
    for (const [x, z, h] of [[-1.9, -0.2, 4.4], [1.9, -0.2, 4.4], [-1.2, -1.8, 5.4], [1.2, -1.8, 5.4], [0, -1.4, 6.4]]) { cyl(g, 0.55, 0.65, h, ice, x, h / 2, z, { ...o, seg: 6 }); cone(g, 0.75, 2.0, ice2, x, h + 1.0, z, { ...o, seg: 6 }); }
    door(g, 0, 0.25, 0.62, 0.8, 1.4, 0x5AA8E8); for (const sx of [-1, 1]) win(g, sx * 0.9, 2.2, 0.62, 0.4, 0.5);
    const sf = group(); sf.position.set(0, 4.3, 0.75); g.add(sf); for (let q = 0; q < 3; q++) { box(sf, 1.6, 0.12, 0.08, 0xFFFFFF, 0, 0, 0, { rz: q * PI / 3, glow: 1.6 }); for (const sx of [-1, 1]) for (const k of [-1, 1]) box(sf, 0.3, 0.07, 0.06, 0xFFFFFF, Math.cos(q * PI / 3) * sx * 0.5, Math.sin(q * PI / 3) * sx * 0.5, 0, { rz: q * PI / 3 + k * 0.8, glow: 1.6 }); }
    spin(sf, 0.6, 'z');
    // the ice queen
    const q = group(); q.position.set(1.5, 0.25, 1.6); q.rotation.y = -0.3; g.add(q);
    cone(q, 0.55, 1.6, 0x8AD0F8, 0, 0.8, 0, { seg: 18, transparent: 0.9, glow: 0.2 }); cap(q, 0.2, 0.4, 0x8AD0F8, 0, 1.75, 0); cone(q, 0.7, 1.8, 0xDFF6FF, 0, 1.0, -0.2, { seg: 18, transparent: 0.45 });
    for (const sx of [-1, 1]) cap(q, 0.06, 0.5, 0xF6E0D2, sx * 0.27, 1.6, 0.05, { rz: sx * 0.5 });
    sph(q, 0.24, 0xF6E0D2, 0, 2.2, 0, { seg: 14 }); sph(q, 0.26, 0xF4ECC8, 0, 2.28, -0.05, { seg: 14, s: [1, 0.9, 1] }); cap(q, 0.09, 0.8, 0xF4ECC8, 0.2, 1.75, 0.12, { rz: 0.15 });
    for (let k = 0; k < 18; k++) sph(g, 0.06, 0xFFFFFF, -2.4 + rnd() * 4.8, 0.3 + rnd() * 6, -2.2 + rnd() * 4.4, { seg: 5, glow: 1.2 });
    return { g, top: 8.4 }; };

  B.unicornHouse = () => { const g = group(); // for @maimnuslsk: a white unicorn house — a round white body with a door in its chest, a golden horn, a rainbow mane and tail, pink hooves
    const w = 0xFFFFFF; sph(g, 1.8, w, 0, 2.3, -0.2, { s: [1.25, 1, 1], seg: 24 });
    for (const [x, z] of [[-1.3, 0.6], [1.3, 0.6], [-1.3, -0.9], [1.3, -0.9]]) { cyl(g, 0.32, 0.3, 1.4, w, x, 0.75, z); cyl(g, 0.34, 0.34, 0.25, 0xFF8AC8, x, 0.12, z); }
    cap(g, 0.6, 0.9, w, 1.4, 3.6, 0.4, { rz: -0.6 }); const hd = group(); hd.position.set(1.9, 4.4, 0.5); g.add(hd); sph(hd, 0.85, w, 0, 0, 0, { s: [1, 0.9, 1], seg: 20 }); cap(hd, 0.45, 0.6, w, 0.55, -0.25, 0.2, { rz: PI / 2 + 0.3 });
    for (const sx of [-1, 1]) { sph(hd, 0.13, 0x1A1A22, 0.2, 0.15, sx * 0.0 + 0.72, { seg: 8 }); } sph(hd, 0.18, 0x1A1A22, 0.1, 0.15, 0.72, { seg: 10 }); sph(hd, 0.2, 0xFFB0C8, -0.1, -0.2, 0.75, { seg: 8, s: [1, 0.6, 0.4] });
    cone(hd, 0.18, 1.2, 0xFFC83A, 0.1, 0.95, 0.1, { rz: -0.35, seg: 12, glow: 0.4 }); for (const sx of [-1, 1]) cone(hd, 0.15, 0.4, w, -0.15, 0.75, sx * 0.35, { rz: 0.2 });
    const rb = [0xFF5A6E, 0xFFA03A, 0xFFE03A, 0x5AD86A, 0x4AA8FF, 0xB06AF2];
    rb.forEach((c, k) => { tube(g, [V(1.4 - k * 0.12, 4.9 - k * 0.15, 0.1), V(0.9 - k * 0.12, 4.0 - k * 0.2, -0.05), V(0.6 - k * 0.1, 3.4 - k * 0.15, -0.1)], 0.13, c);
      tube(g, [V(-2.1, 2.6 - k * 0.12, -0.3), V(-2.8, 2.2 - k * 0.15, -0.3), V(-3.0, 1.2 - k * 0.12, -0.2)], 0.12, c); });
    door(g, 0.4, 1.35, 1.32, 0.7, 1.1, 0xFFB0D8, 0, -0.1); for (const x of [-1.0, 0.0]) win(g, x, 2.8, 1.35, 0.35, 0.35);
    for (let k = 0; k < 8; k++) heart(g, -2 + rnd() * 4, 5.5 + rnd() * 1.5, -0.5, 0.18, [0xFF8AC8, 0xB06AF2][k % 2], 0.08, { glow: 0.6 });
    return { g, top: 6.8 }; };

  B.arielCastle = () => { const m = castle(0xF8E4F4, 0x2AB8B8, 0xFF7AC0, 1.05); const g = m.g; // for @ayana014_sss: a little mermaid's sea castle — pink-pearl walls, turquoise and pink spires, shells, and a mermaid on a rock in front
    for (let k = 0; k < 8; k++) { const sh = B.shell(); sh.g.scale.setScalar(0.12); sh.g.position.set(-2.4 + k * 0.7, 0, 2.1 + (k % 2) * 0.2); g.add(sh.g); }
    const r = group(); r.position.set(2.0, 0, 2.0); g.add(r); sph(r, 0.7, 0x8A8E98, 0, 0.3, 0, { s: [1.2, 0.6, 1], seg: 10, flat: true });
    cap(r, 0.22, 0.5, 0xF6D2B8, 0, 1.15, 0); sph(r, 0.24, 0xF6D2B8, 0, 1.7, 0, { seg: 12 }); sph(r, 0.3, 0xE0302A, -0.05, 1.75, -0.12, { seg: 12, s: [1, 1.1, 1.1] }); cap(r, 0.16, 0.6, 0xE0302A, 0, 1.3, -0.25);
    box(r, 0.42, 0.14, 0.2, 0x9A5AD8, 0, 1.15, 0.12); tube(r, [V(0, 0.85, 0.1), V(0.3, 0.6, 0.35), V(0.7, 0.55, 0.4), V(1.0, 0.8, 0.3)], 0.2, 0x2AB87A);
    cone(r, 0.35, 0.4, 0x2AB87A, 1.1, 0.95, 0.3, { rz: -0.8, seg: 3 });
    return m; };

  B.blueHouse = () => { const m = cottage(0x5A9AE8, 0x1F4A9A, { door: 0xFFFFFF, flowers: 0xFFFFFF }); return m; }; // for @mohiranarzikulova: «просто синий дом»

  B.snowmanGarland = () => { const m = B.snowmanHouse(); const g = m.g; // for @ksusha11462 (her order from series 6): a snowman house wound with a fairy-light garland
    bulbs(g, Array.from({ length: 46 }, (_, q) => { const t = q / 45, a = t * PI * 7; const y = 0.4 + t * (m.top - 1.6); const r = 2.0 - t * 1.2; return [Math.cos(a) * r, y, Math.sin(a) * r]; }), 0.1);
    return m; };

  B.amanitaRed = () => { const g = group(); // for @lizachwic: a fly agaric house — a red cap with white spots, a white stem with a frilly ring, a round door and windows
    cyl(g, 1.0, 1.35, 3.0, 0xFFF8EE, 0, 1.5, 0, { seg: 24 }); cyl(g, 1.5, 1.05, 0.45, 0xFFFFFF, 0, 2.6, 0, { seg: 24 });
    sph(g, 2.6, 0xE0202E, 0, 3.0, 0, { half: true, seg: 32, s: [1, 0.72, 1] }); cyl(g, 2.6, 2.6, 0.1, 0xF4E6D8, 0, 3.02, 0, { seg: 32 });
    for (let q = 0; q < 18; q++) { const u = q * 2.4, v = 0.2 + (q % 5) * 0.27; sph(g, 0.26, 0xFFFFFF, Math.sin(v) * Math.cos(u) * 2.6, 3.0 + Math.cos(v) * 1.87, Math.sin(v) * Math.sin(u) * 2.6, { seg: 8, s: [1, 0.5, 1] }); }
    door(g, 0, 0, 1.33, 0.7, 1.2, 0x8A5A34, 0, -0.06); win(g, -0.6, 1.9, 1.15, 0.35, 0.35, -0.5); win(g, 0.6, 1.9, 1.15, 0.35, 0.35, 0.5);
    for (const [x, z] of [[-1.9, 1.6], [1.8, 1.8]]) { cyl(g, 0.12, 0.15, 0.6, 0xFFFFFF, x, 0.3, z); sph(g, 0.4, 0xE0202E, x, 0.6, z, { half: true, seg: 12 }); }
    return { g, top: 5.0 }; };

  B.cockatiel = () => { const g = group(); // for @naina_sel: a cockatiel house — a grey bird with a yellow face, a tall yellow crest, round orange cheeks, sitting on a perch
    const gr = 0x9A9EA8, ye = 0xFFE05A; box(g, 4.4, 0.3, 0.3, 0x8A5A34, 0, 0.9, 0.2); for (const sx of [-1, 1]) cyl(g, 0.12, 0.15, 0.9, 0x8A5A34, sx * 2.0, 0.45, 0.2);
    sph(g, 1.6, gr, 0, 2.6, 0, { s: [1, 1.25, 1], seg: 24 }); sph(g, 1.0, 0xC8CCD4, 0, 2.3, 0.8, { s: [1, 1.2, 0.6], seg: 16 });
    for (const sx of [-1, 1]) { sph(g, 1.0, 0x7A7E88, sx * 1.35, 2.6, -0.3, { s: [0.35, 1.2, 1], seg: 14 }); box(g, 0.35, 0.12, 0.25, 0xF2A8A8, sx * 0.5, 0.95, 0.5); }
    sph(g, 1.15, ye, 0, 4.6, 0.3, { seg: 20 }); for (const sx of [-1, 1]) { sph(g, 0.32, 0xFF8A3A, sx * 0.72, 4.35, 0.95, { s: [1, 1, 0.4], seg: 12 }); sph(g, 0.16, 0x1A1A22, sx * 0.48, 4.85, 1.18, { seg: 10 }); }
    cone(g, 0.2, 0.4, 0x8A8E98, 0, 4.4, 1.45, { rx: PI / 2 + 0.6, seg: 8 });
    for (let k = 0; k < 4; k++) cone(g, 0.12, 1.3 - k * 0.15, ye, 0, 5.9 + k * 0.1, 0.1 - k * 0.15, { rx: -0.45 - k * 0.15, seg: 6 });
    cone(g, 0.5, 2.0, 0x7A7E88, 0, 1.0, -1.4, { rx: -2.3, seg: 6 });
    door(g, 0, 1.6, 1.08, 0.6, 0.9, 0x8A5A34, 0, -0.2); win(g, 0, 3.0, 1.05, 0.3, 0.3);
    return { g, top: 7.2 }; };

  B.redHeel = () => { const g = group(); // for @11.1ayana.__: a house shaped like a shiny red high-heeled shoe — the toe is the house, the heel is a tower, windows along the side
    const r = 0xD81E3A, o = { metal: 0.2, rough: 0.2 };
    const s = new THREE.Shape(); s.moveTo(-2.6, 0); s.lineTo(1.6, 0); s.quadraticCurveTo(2.6, 0, 2.6, 0.7); s.lineTo(2.4, 1.4); s.quadraticCurveTo(1.4, 1.5, 0.2, 2.6); s.lineTo(-1.6, 4.4); s.lineTo(-2.6, 4.6); s.lineTo(-2.6, 0); s.closePath();
    const sole = shape3(g, s, 2.4, r, 0, 0, -1.2, o); sole.rotation.y = 0; sole.scale.z = 1;
    const hole = new THREE.Shape(); hole.moveTo(-2.3, 2.5); hole.lineTo(-0.2, 2.5); hole.quadraticCurveTo(-1.0, 3.6, -2.3, 4.1); hole.closePath(); shape3(g, hole, 2.0, 0x5A0A18, 0, 0.02, -1.0);
    box(g, 0.5, 4.2, 0.6, r, -2.35, 2.1, 0, o); box(g, 5.4, 0.08, 2.6, 0x1A1A22, -0.1, 0.04, 0);
    door(g, 1.3, 0.08, 1.22, 0.6, 1.0, 0xFFFFFF); for (const x of [-1.6, -0.6, 0.4]) win(g, x, 1.4, 1.22, 0.4, 0.5);
    sph(g, 0.3, 0xFFFFFF, 1.6, 1.25, 1.22, { seg: 12, s: [1, 1, 0.3], metal: 0.6, glow: 0.4 });
    return { g, top: 5.0 }; };

  B.dolphinHouse = () => { const g = group(); // for @delia_offical_: a smiling blue dolphin house leaping out of a wave, a door in its belly, round windows
    const b = 0x4A9AD8, w = 0xE6F2FA; const d = group(); d.position.set(0, 0.4, 0); d.rotation.z = 0.35; g.add(d);
    cap(d, 1.3, 3.0, b, 0, 2.4, 0, { rz: PI / 2 }); sph(d, 1.0, w, 0.2, 1.75, 0.3, { s: [2.0, 0.6, 0.9], seg: 16 }); cap(d, 0.45, 0.9, b, 2.7, 2.2, 0, { rz: PI / 2 });
    cone(d, 0.6, 1.2, b, 0, 3.9, -0.1, { rz: 0.4, seg: 8 }); cone(d, 0.5, 1.4, b, -2.6, 2.6, 0, { rz: PI / 2 + 0.6, seg: 8 }); box(d, 0.3, 1.6, 0.2, b, -3.2, 2.9, 0, { rz: 0.3 });
    for (const sz of [-1, 1]) { sph(d, 0.18, 0x1A1A22, 1.9, 2.7, sz * 0.8, { seg: 8 }); box(d, 1.0, 0.15, 0.6, b, 0.6, 1.5, sz * 1.2, { rx: sz * 0.5 }); }
    tor(d, 0.4, 0.06, 0x1A3A5A, 2.4, 2.1, 0.5, { arc: PI, rz: PI });
    door(d, 0.2, 1.15, 1.22, 0.6, 0.9, 0x2A6AA8, 0, -0.3); for (const x of [-1.0, 1.2]) win(d, x, 2.5, 1.27, 0.35, 0.35);
    for (let k = 0; k < 10; k++) { const a = k / 10 * PI * 2; sph(g, 0.5 + (k % 3) * 0.15, k % 2 ? 0x6FD8FF : 0xFFFFFF, Math.cos(a) * 2.2, 0.3, Math.sin(a) * 1.9, { seg: 10, s: [1, 0.6, 1], transparent: 0.85 }); }
    return { g, top: 5.8 }; };

  B.pineappleBig = () => wrap(B.pineapple(), 1.1); // for @umarhuk: «дом ананас»

  B.mrBeastHouse = () => { const g = group(); // for @alisakusharat: a big YouTuber's house — a white-and-blue modern house, a pool, stacks of money and flying banknotes
    box(g, 4.6, 0.2, 4.8, 0xE8E2D6, 0, 0.1, 0); box(g, 3.2, 2.0, 2.4, 0xFFFFFF, -0.6, 1.2, -1.0); box(g, 2.6, 1.6, 2.0, 0x2A9AF0, -0.2, 3.0, -1.2);
    box(g, 3.0, 1.6, 0.05, 0x9AD8FF, -0.6, 1.2, 0.21, { glow: 0.2, transparent: 0.8 }); box(g, 2.0, 1.0, 0.05, 0x9AD8FF, -0.2, 3.0, -0.19, { glow: 0.2, transparent: 0.8 });
    plate(g, 'MrBeast', -0.2, 4.1, -0.19, 2.0, 0.5, '#1A6AD0', '#FFFFFF');
    box(g, 2.0, 0.14, 1.6, 0xFFFFFF, 1.2, 0.27, 1.4); box(g, 1.8, 0.12, 1.4, 0x3AC8E8, 1.2, 0.3, 1.4, { glow: 0.35 });
    for (let k = 0; k < 6; k++) { const x = -1.9 + (k % 3) * 0.55, z = 1.2 + Math.floor(k / 3) * 0.8; for (let y = 0; y < 3 + (k % 3); y++) box(g, 0.5, 0.12, 0.28, 0x5AB85A, x, 0.26 + y * 0.13, z); box(g, 0.08, 0.14 + 0.13 * (2 + (k % 3)), 0.29, 0xFFFFFF, x, 0.3 + 0.065 * (2 + (k % 3)), z); }
    for (let k = 0; k < 14; k++) { const m = box(g, 0.4, 0.02, 0.2, 0x6AC86A, -2 + rnd() * 4, 3 + rnd() * 3, -1 + rnd() * 3); m.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); }
    return { g, top: 5.8 }; };

  B.moonGold = () => { const m = B.moonAisulu(); const g = m.g; // for @sabira50308: a golden Moon house (the same Moon, without Айсулу)
    g.children.filter((o) => o.position.x > 1.2 && o.position.z > 1.0).forEach((o) => g.remove(o)); return m; };

  B.hogwartsSmall = () => wrap(B.hogwarts(), 0.72); // for @diana_sarbayeva

  B.tower10000KG = () => flagTower(0xD8263D, 26, '10000', 'kg'); // for @4_je.ep_4: 10000 floors with the flag of Kyrgyzstan

  B.axolotl = () => { const g = group(); // for @zubalzatn: a pink axolotl house — a round pink body and head, a big smile, frilly gills on both sides, little legs, a long tail
    const p = 0xFFB0C8, p2 = 0xFF6FA0;
    cap(g, 1.4, 2.4, p, -0.3, 1.5, 0, { rz: PI / 2 }); const h = group(); h.position.set(1.9, 2.3, 0.2); g.add(h); sph(h, 1.55, p, 0, 0, 0, { s: [1, 0.85, 1.1], seg: 24 });
    for (const sz of [-1, 1]) { sph(h, 0.2, 0x1A1A22, 0.9, 0.35, sz * 0.75, { seg: 10 }); for (let k = 0; k < 3; k++) { const gl = group(); gl.position.set(-0.3, 0.6 - k * 0.45, sz * 1.5); gl.rotation.set(sz * (0.6 - k * 0.3), 0, 0.5 - k * 0.4); h.add(gl); cap(gl, 0.12, 0.9, p2, 0, 0.5, 0); for (let f = 0; f < 4; f++) sph(gl, 0.13, p2, 0.12, 0.2 + f * 0.25, 0, { seg: 6, s: [1.2, 0.6, 0.6] }); } }
    tor(h, 0.55, 0.06, 0x8A2A4A, 1.35, -0.25, 0, { arc: PI, rz: PI, ry: PI / 2 });
    for (const [x, z] of [[-1.4, 1.1], [-1.4, -1.1], [0.9, 1.1], [0.9, -1.1]]) { cap(g, 0.22, 0.4, p, x, 0.45, z); }
    tube(g, [V(-1.9, 1.5, 0), V(-2.6, 1.3, 0.3), V(-3.0, 0.9, 0.1), V(-3.2, 0.5, -0.3)], 0.35, p); box(g, 2.0, 0.6, 0.06, p2, -2.4, 1.6, 0, { rz: -0.3 });
    door(g, -0.4, 0.4, 1.3, 0.6, 1.0, 0xC85A80, 0, -0.2); win(g, 0.6, 1.9, 1.25, 0.35, 0.35);
    return { g, top: 4.4 }; };

  B.pineappleGary = () => { const m = B.pineapple(); const g = m.g; // for @eva.yun: the pineapple house again, this time with the pet sea snail by the door
    const s = group(); s.position.set(-2.0, 0, 1.6); s.rotation.y = 0.4; g.add(s);
    cap(s, 0.22, 0.9, 0x8ADFC8, 0, 0.22, 0, { rz: PI / 2 }); sph(s, 0.55, 0xF29AB0, -0.1, 0.75, -0.05, { seg: 16, s: [1, 1, 0.8] }); tor(s, 0.28, 0.08, 0xC8607A, -0.1, 0.75, 0.38, {});
    for (const sx of [-1, 1]) { cyl(s, 0.03, 0.03, 0.6, 0x8ADFC8, 0.5, 0.65, sx * 0.1, { rz: -0.2 }); sph(s, 0.1, 0xFFFFFF, 0.56, 0.98, sx * 0.1, { seg: 8 }); sph(s, 0.05, 0xE0202E, 0.64, 0.98, sx * 0.1, { seg: 6 }); }
    return m; };
}
