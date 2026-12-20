// UNDERWATER CITY, SERIES 5 HOUSES — every new order from the comments under series 4.
// Same rules as models.js: front faces +z, base at y = 0, footprint about 5 x 5, each returns { g, top }.
export function makeModelsU5(THREE, K, B, live) {
  const { box, cyl, sph, cone, tor, cap, win, door, bulbs, plate, cottage, group, heart } = K;
  const castle = B._castle, starSolid = B._starSolid, wrap = B._wrap;
  const PI = Math.PI;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const tube = (p, pts, r, c, o = {}) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, r, 10), new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, emissive: o.glow ? c : 0x000000, emissiveIntensity: o.glow || 0 })); m.castShadow = true; p.add(m); return m; };
  let sd = 29; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  const eyes = (p, x, y, z, s = 1, gap = 0.45) => { for (const k of [-1, 1]) { sph(p, 0.22 * s, 0xFFFFFF, x + k * gap * s, y, z, { seg: 12 }); sph(p, 0.12 * s, 0x1A1A22, x + k * gap * s, y, z + 0.14 * s, { seg: 10 }); } };
  const flowers = (p, pts, cols = [0xFF6F8A, 0xFFD36E, 0xB48AF2, 0xFFFFFF, 0xFF9A4A]) => pts.forEach(([x, z], q) => { cyl(p, 0.04, 0.04, 0.5, 0x3EA84A, x, 0.25, z); sph(p, 0.2, cols[q % cols.length], x, 0.55, z, { seg: 10 }); });
  const spin = (o, speed, axis = 'y') => live.spin.push({ o, speed, axis });

  // ---------- @alisakusharat: «построй большое поле для волейбола», and «мой дом в видео первый» ----------
  B.volleyCourt = () => { const g = group();
    box(g, 6.0, 0.2, 5.0, 0xF2D49A, 0, 0.1, 0.3); box(g, 4.6, 0.04, 3.4, 0xFFB04A, 0, 0.22, 0.4);
    for (const [w, d, x, z] of [[4.6, 0.08, 0, -1.3], [4.6, 0.08, 0, 2.1], [0.08, 3.4, -2.3, 0.4], [0.08, 3.4, 2.3, 0.4], [0.06, 3.4, -0.8, 0.4], [0.06, 3.4, 0.8, 0.4]]) box(g, w, 0.05, d, 0xFFFFFF, x, 0.25, z);
    for (const z of [-1.55, 2.35]) { cyl(g, 0.07, 0.07, 2.4, 0xE8E8F0, 0, 1.4, z, { metal: 0.4 }); }
    box(g, 0.04, 0.7, 3.9, 0xFFFFFF, 0, 1.95, 0.4, { transparent: 0.55 }); box(g, 0.08, 0.1, 3.9, 0xFFFFFF, 0, 2.32, 0.4); box(g, 0.06, 0.06, 3.9, 0x1A2A6A, 0, 1.6, 0.4);
    for (let q = 0; q < 10; q++) box(g, 0.05, 0.7, 0.02, 0xE0E4F0, 0, 1.95, -1.4 + q * 0.39);
    const ball = group(); ball.position.set(-0.9, 3.4, 0.6); g.add(ball); sph(ball, 0.38, 0xFFFFFF, 0, 0, 0, { seg: 18 });
    for (const [c, r] of [[0xFFD32A, 0], [0x2A6AD8, PI / 2]]) tor(ball, 0.38, 0.06, c, 0, 0, 0, { ry: r }); spin(ball, 1.6, 'z');
    // the club house behind the court, with stands
    const m = cottage(0xFFF4E0, 0x2A8AD8, { door: 0xFFFFFF, flowers: 0xFFD36E }); m.g.scale.setScalar(0.55); m.g.position.set(-1.6, 0.2, -2.1); g.add(m.g);
    for (let q = 0; q < 3; q++) box(g, 2.4, 0.3, 0.45, [0xFF6FA8, 0xFFD36E, 0x6FD8FF][q], 1.4, 0.35 + q * 0.3, -1.95 - q * 0.42);
    plate(g, 'Волейбол', 0, 0.42, 2.82, 2.0, 0.5, '#2A6AD8', '#FFFFFF');
    return { g, top: 4.0 }; };

  // ---------- @akjigitova_ailun: «дом Маши и медведя, третий раз спрашиваю» (and «если не умеешь — дом шаурму»): both ----------
  B.mashaShawarma = () => { const m = B.mashaBear(); const g = m.g;
    const sh = B.shawarma(); sh.g.scale.setScalar(0.32); sh.g.position.set(-2.4, 0, -2.3); g.add(sh.g); plate(g, 'Шаурма', -2.4, 0.4, -1.55, 1.2, 0.36, '#C85A1A', '#FFFFFF');
    return m; };

  // a small aeroplane: fuselage along +x, wings along z
  const plane = (p, s, body = 0xFFFFFF, stripe = 0x2A6AD8) => { const a = group(); a.scale.setScalar(s); p.add(a);
    cap(a, 0.35, 2.6, body, 0, 0, 0, { rz: PI / 2 });
    for (let q = 0; q < 7; q++) for (const k of [-1, 1]) sph(a, 0.07, 0x1A2A4A, -0.9 + q * 0.3, 0.1, k * 0.33, { seg: 6 });
    box(a, 0.7, 0.07, 3.4, body, -0.1, -0.05, 0); box(a, 0.4, 0.06, 1.3, body, -1.55, 0.05, 0); box(a, 0.5, 0.8, 0.07, stripe, -1.6, 0.45, 0);
    for (const k of [-1, 1]) cyl(a, 0.13, 0.13, 0.45, 0xB8BEC8, 0.1, -0.22, k * 0.8, { rz: PI / 2 }); sph(a, 0.2, 0x1A2A4A, 1.5, 0.12, 0, { s: [1, 0.6, 1.3], seg: 10 }); return a; };

  // ---------- @geo_krii: «большой гигантский аэропорт с самолётами» ----------
  B.airport = () => { const g = group();
    box(g, 6.2, 0.16, 6.0, 0x7A808E, 0, 0.08, 0); box(g, 6.2, 0.04, 1.4, 0x3A3E48, 0, 0.18, 1.9); for (let q = 0; q < 6; q++) box(g, 0.6, 0.03, 0.1, 0xFFFFFF, -2.6 + q * 1.05, 0.21, 1.9);
    const tm = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 4.4, 24, 1, false, 0, PI), new THREE.MeshStandardMaterial({ color: 0x6FC8F0, roughness: 0.15, metalness: 0.3, emissive: 0x3A8AB8, emissiveIntensity: 0.25 }));
    tm.rotation.set(0, 0, PI / 2); tm.scale.set(1, 1, 0.8); tm.position.set(-0.6, 0.2, -1.6); tm.castShadow = true; g.add(tm); box(g, 4.6, 0.2, 2.6, 0xF4F4F8, -0.6, 0.2, -1.6);
    plate(g, 'АЭРОПОРТ', -0.6, 2.1, -0.55, 2.8, 0.55, '#1A3A8A', '#FFFFFF'); door(g, -0.6, 0.25, -0.38, 0.9, 1.0, 0xE8F4FF);
    cyl(g, 0.35, 0.45, 4.6, 0xF4F4F8, 2.4, 2.5, -1.9); cyl(g, 0.8, 0.6, 0.8, 0x4AB8E8, 2.4, 5.1, -1.9, { transparent: 0.75, glow: 0.3 }); cyl(g, 0.9, 0.9, 0.12, 0x1A3A8A, 2.4, 5.6, -1.9); sph(g, 0.12, 0xFF3A3A, 2.4, 5.9, -1.9, { glow: 2 });
    const p1 = plane(g, 0.75); p1.position.set(-0.8, 0.55, 1.9); const p2 = plane(g, 0.6, 0xFFFFFF, 0xE0394F); p2.position.set(1.4, 4.2, 1.2); p2.rotation.set(0.3, 0.4, 0.25);
    const p3 = plane(g, 0.5, 0xFFFFFF, 0x2AA88A); p3.position.set(2.0, 0.45, 0.3); p3.rotation.y = PI;
    return { g, top: 6.0 }; };

  // ---------- @ali5597808: «дом картонный» — a big cardboard box with its flaps open, tape, arrows and a cut-out door ----------
  B.cardboardHouse = () => { const g = group(); const cb = 0xC8955A, dk = 0x8A5A2E;
    box(g, 3.8, 2.8, 3.2, cb, 0, 1.4, 0, { rough: 1 }); box(g, 0.5, 0.02, 3.22, 0xE8C890, 0, 2.81, 0); box(g, 0.5, 1.0, 0.02, 0xE8C890, 0, 2.3, 1.61);
    for (const k of [-1, 1]) { box(g, 0.05, 1.5, 3.2, cb, k * 2.3, 3.2, 0, { rz: k * -0.6 }); box(g, 3.8, 1.3, 0.05, cb, 0, 3.15, k * 2.0, { rx: k * 0.6 }); }
    door(g, -0.7, 0, 1.62, 0.8, 1.4, dk); for (const [x, y] of [[0.9, 1.6]]) box(g, 0.8, 0.7, 0.03, 0x3A2A1A, x, y, 1.62); box(g, 0.9, 0.06, 0.04, 0xE8C890, 0.9, 1.6, 1.63); box(g, 0.06, 0.8, 0.04, 0xE8C890, 0.9, 1.6, 1.63);
    plate(g, '↑↑', 1.0, 0.65, 1.62, 0.8, 0.45, '#C8955A', '#3A2A1A', 'bold 44px Inter'); plate(g, 'ХРУПКО', 0, 1.5, -1.62, 1.6, 0.45, '#C8955A', '#B8281A');
    return { g, top: 4.4 }; };

  // ---------- @arietsokubasev: «дом самолёт» — a big airliner on stilts, with stairs to the door ----------
  B.planeHouse = () => { const g = group(); const a = plane(g, 1.9, 0xFFFFFF, 0x2A6AD8); a.position.set(0, 2.0, 0); a.rotation.y = 0.5;
    for (const [x, z] of [[1.3, 0], [-0.9, 0.9], [-0.9, -0.9]]) { const q = V(x, 0, z).applyAxisAngle(V(0, 1, 0), 0.5); cyl(g, 0.1, 0.1, 1.4, 0xB8BEC8, q.x, 0.7, q.z); }
    const st = group(); st.position.set(1.1, 0, 1.3); st.rotation.y = 0.5; g.add(st); for (let q = 0; q < 6; q++) box(st, 0.7, 0.12, 0.3, 0xF4F4F8, 0, 0.15 + q * 0.27, 1.5 - q * 0.22);
    box(st, 0.05, 1.8, 0.05, 0xB8BEC8, 0.35, 1.0, 0.9); box(st, 0.05, 1.8, 0.05, 0xB8BEC8, -0.35, 1.0, 0.9); box(st, 0.62, 0.95, 0.05, 0xFFD36E, 0, 2.15, 0.33, { glow: 0.5 });
    return { g, top: 4.4 }; };

  // ---------- @ayana014_sss: «дом блестящей ракушки» — a pearly scallop shell that glitters ----------
  B.shellSparkle = () => { const g = group();
    cyl(g, 2.4, 2.6, 0.3, 0xF2DCA0, 0, 0.15, 0, { seg: 32 });
    const fan = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.0, 0.7, 40, 1, false, -1.2, 2.4), new THREE.MeshStandardMaterial({ color: 0xFFD6EA, roughness: 0.22, metalness: 0.45, emissive: 0xFF9AC8, emissiveIntensity: 0.12 }));
    fan.rotation.x = -PI / 2; fan.position.set(0, 0.55, 0); fan.castShadow = true; g.add(fan);
    for (let q = 0; q < 9; q++) { const a = -1.12 + q * 0.28; box(g, 0.14, 2.9, 0.12, 0xFFB0D4, Math.sin(a) * 1.5, 0.55 + Math.cos(a) * 1.5, 0.37, { rz: -a, metal: 0.4, rough: 0.3 }); }
    tor(g, 3.0, 0.12, 0xFFC0DC, 0, 0.55, 0, { arc: 2.4, rz: PI / 2 - 1.2, metal: 0.5 });
    cone(g, 0.9, 0.8, 0xFFC0DC, 0, 0.6, 0, { metal: 0.5, rough: 0.25 });
    for (let q = 0; q < 34; q++) { const a = -1.1 + rnd() * 2.2, r = 0.9 + rnd() * 2.0; sph(g, 0.06 + rnd() * 0.05, [0xFFFFFF, 0xFFE8A0, 0xC8F0FF][q % 3], Math.sin(a) * r, 0.55 + Math.cos(a) * r, 0.42, { seg: 6, glow: 2.5 }); }
    door(g, 0, 0.3, 0.37, 0.7, 1.2, 0xFFFFFF, 0, -0.3); for (const x of [-1.1, 1.1]) win(g, x, 1.9, 0.37, 0.45, 0.45);
    sph(g, 0.45, 0xFFFFFF, 0, 3.75, 0.4, { seg: 20, metal: 0.3, rough: 0.1, glow: 0.4 });
    return { g, top: 4.4 }; };

  // ---------- @ayana014_sss: «по соседству дом-замок подводный» for her three friends — three sea castles side by side ----------
  const seaCastle = (wall, roofA, roofB) => () => { const m = castle(wall, roofA, roofB, 1.0); const g = m.g;
    for (const [x, z, c] of [[-2.4, 2.3, 0xFF6F8A], [2.4, 2.4, 0xB48AF2]]) for (let k = 0; k < 3; k++) cyl(g, 0.12, 0.08, 0.9, c, x + Math.cos(k * 2.1) * 0.25, 0.45, z + Math.sin(k * 2.1) * 0.25, { rz: Math.cos(k * 2.1) * 0.4 });
    for (let q = 0; q < 3; q++) tube(g, [V(-2.5 + q * 0.2, 0, -2.2), V(-2.3 + q * 0.2, 1.2, -2.1), V(-2.6 + q * 0.2, 2.4, -2.2)], 0.06, 0x3EA84A);
    sph(g, 0.35, 0xFFFFFF, 2.2, 0.4, 2.3, { seg: 14, metal: 0.3, glow: 0.4 }); return m; };
  B.seaCastleTeal = seaCastle(0xE0FFF8, 0x2AB8B0, 0x6FD8FF);
  B.seaCastlePink = seaCastle(0xFFF0F6, 0xFF6FA8, 0xFFD36E);
  B.seaCastleLilac = seaCastle(0xF4ECFF, 0x8A6AE0, 0x6FD8FF);

  // ---------- @zilolalovely: «дом фиолетовый» ----------
  B.purpleHouse = () => { const m = cottage(0xC8A8F4, 0x6A3AB8, { door: 0xFFFFFF, flowers: 0xB48AF2 }); const g = m.g;
    bulbs(g, Array.from({ length: 11 }, (_, q) => [-2.0 + q * 0.4, 2.65 + (q < 6 ? q : 10 - q) * 0.33, 1.6]), 0.08);
    flowers(g, [[-2.3, 2.3], [-1.8, 2.5], [1.8, 2.5], [2.3, 2.3], [-2.4, 1.6], [2.4, 1.6]], [0xB48AF2, 0x8A5AD8, 0xE0B8FF]);
    cyl(g, 0.02, 0.02, 2.0, 0xFFFFFF, 2.3, 2.6, 0.8); sph(g, 0.5, 0x9A5AE8, 2.3, 3.9, 0.8, { s: [1, 1.2, 1], seg: 14, rough: 0.3 });
    heart(g, 0, 3.95, 0.9, 0.5, 0xFFFFFF, 0.2, { glow: 0.4 });
    return { g, top: Math.max(m.top, 4.6) }; };

  // ---------- @dasa4060482: «домик в виде крыски» + a photo of her two rats (a grey one and a white one) ----------
  const rat = (p, c, ear, s) => { const r = group(); r.scale.setScalar(s); p.add(r);
    sph(r, 2.0, c, 0, 1.8, 0, { s: [1.45, 0.92, 1.0], seg: 28, rough: 0.9 }); sph(r, 1.05, c, 2.55, 1.6, 0, { s: [1.25, 0.95, 0.95], seg: 22, rough: 0.9 });
    sph(r, 0.22, 0xFF8AA8, 3.85, 1.55, 0, { seg: 10 }); for (const k of [-1, 1]) { sph(r, 0.55, ear, 2.3, 2.55, k * 0.75, { s: [0.4, 1, 1], seg: 14 }); sph(r, 0.16, 0x1A1A22, 3.2, 1.95, k * 0.5, { seg: 8 });
      for (const d of [-0.12, 0.08]) box(r, 0.02, 0.02, 0.9, 0x6A6A70, 3.7, 1.5 + d, k * 0.45, { ry: k * 0.3 }); }
    for (const [x, z] of [[1.6, 1.0], [1.6, -1.0], [-1.4, 1.1], [-1.4, -1.1]]) sph(r, 0.32, 0xFFB0C0, x, 0.25, z, { s: [1.3, 0.6, 1], seg: 10 });
    tube(r, [V(-2.7, 1.2, 0), V(-3.6, 0.5, 0.4), V(-4.0, 0.25, 1.4), V(-3.4, 0.2, 2.2)], 0.14, 0xFFB0C0); return r; };
  B.ratHouse = () => { const g = group(); cyl(g, 2.9, 3.0, 0.2, 0xF2DCA0, 0, 0.1, 0, { seg: 32 });
    const big = rat(g, 0x8A8A92, 0xD8A0A8, 0.82); big.position.set(-0.3, 0.1, -0.4); big.rotation.y = -0.35;
    door(g, -0.1, 0.25, 1.23, 0.6, 1.0, 0x5A4A3A, 0, -0.3); win(g, -1.3, 1.6, 1.0, 0.4, 0.4); win(g, 0.9, 1.75, 1.1, 0.4, 0.4);
    const small = rat(g, 0xF8F6F2, 0xF2B8C0, 0.34); small.position.set(1.4, 0.15, 2.0); small.rotation.y = -1.9;
    return { g, top: 4.4 }; };

  // ---------- @goose.lover_alice: «дом в виде снежного шара ⭐» ----------
  B.snowGlobeHouse = () => { const g = group();
    cyl(g, 2.3, 2.6, 1.0, 0x8A2A3A, 0, 0.5, 0, { seg: 32 }); tor(g, 2.3, 0.14, 0xFFC83A, 0, 1.0, 0, { rx: PI / 2, metal: 0.6 }); tor(g, 2.58, 0.12, 0xFFC83A, 0, 0.06, 0, { rx: PI / 2, metal: 0.6 });
    door(g, 0, 0.0, 2.52, 0.6, 0.8, 0xFFC83A, 0, -0.12);
    cyl(g, 2.15, 2.15, 0.3, 0xFFFFFF, 0, 1.15, 0, { seg: 28 }); const h = cottage(0xFFF1DA, 0xE0394F, { door: 0x3A6AD8 }); h.g.scale.setScalar(0.42); h.g.position.set(-0.3, 1.3, -0.2); g.add(h.g);
    for (const [x, z, s] of [[1.2, -0.6, 1], [1.4, 0.7, 0.7], [-1.4, 0.8, 0.6]]) { cone(g, 0.45 * s, 1.2 * s, 0x2E8A4E, x, 1.3 + 0.6 * s, z); cone(g, 0.3 * s, 0.8 * s, 0x3EA85A, x, 1.3 + 1.1 * s, z); }
    for (let q = 0; q < 26; q++) { const a = rnd() * PI * 2, r = rnd() * 1.9, y = 1.6 + rnd() * 3.2; if (Math.hypot(r, y - 3.4) > 2.4) continue; sph(g, 0.07, 0xFFFFFF, Math.cos(a) * r, y, Math.sin(a) * r, { seg: 6, glow: 0.6 }); }
    sph(g, 2.5, 0xDFF6FF, 0, 3.4, 0, { seg: 32, transparent: 0.22, rough: 0.05 });
    const st = group(); st.position.set(0, 6.5, 0); g.add(st); starSolid(st, 0.6, 0.25, 0xFFD32A, 0, 0, 0, { glow: 1.2 }); spin(st, 0.8);
    return { g, top: 7.4 }; };

  // ---------- @ksusha11462: «дом в виде осьминога» — a coral-red octopus with a door under its eyes and curling arms ----------
  B.octopusHouse = () => { const g = group(); const c = 0xFF6F7A, c2 = 0xFFB0B8;
    for (let q = 0; q < 8; q++) { const a = q * PI / 4 + 0.2, ca = Math.cos(a), sa = Math.sin(a), side = q % 2 ? 1 : -1;
      tube(g, [V(ca * 1.2, 1.6, sa * 1.2), V(ca * 2.1, 0.5, sa * 2.1), V(ca * 2.8 - sa * 0.4 * side, 0.3, sa * 2.8 + ca * 0.4 * side), V(ca * 2.7 - sa * 0.9 * side, 0.8, sa * 2.7 + ca * 0.9 * side), V(ca * 2.3 - sa * 0.8 * side, 1.0, sa * 2.3 + ca * 0.8 * side)], 0.32, c);
      for (let k = 0; k < 3; k++) sph(g, 0.1, c2, ca * (1.9 + k * 0.35), 0.45, sa * (1.9 + k * 0.35), { seg: 6 }); }
    sph(g, 2.1, c, 0, 3.0, 0, { s: [1, 1.15, 0.95], seg: 30, rough: 0.5 }); for (let q = 0; q < 6; q++) sph(g, 0.22, c2, Math.cos(q * 1.1) * 1.4, 3.8 + (q % 2) * 0.6, -1.2 + Math.sin(q * 1.1) * 0.4, { seg: 8 });
    for (const k of [-1, 1]) { sph(g, 0.5, 0xFFFFFF, k * 0.75, 3.4, 1.65, { seg: 16 }); sph(g, 0.26, 0x1A1A22, k * 0.75, 3.4, 2.05, { seg: 12 }); sph(g, 0.08, 0xFFFFFF, k * 0.75 + 0.1, 3.5, 2.28, { seg: 6 }); }
    tor(g, 0.35, 0.07, 0xB8283A, 0, 2.85, 1.9, { arc: PI, rz: PI }); door(g, 0, 1.0, 1.75, 0.65, 1.0, 0x8A1A2A, 0, -0.3); for (const x of [-1.25, 1.25]) win(g, x, 2.4, 1.5, 0.4, 0.4, x > 0 ? -0.6 : 0.6);
    return { g, top: 5.6 }; };

  // ---------- @sofiek.diaries: «моего дома нет — 2 этажа, гирлянды, рядом ёлочка и снеговик» (her series-3 house is replaced by exactly that) ----------
  B.newYear2 = () => { const g = group();
    box(g, 3.6, 2.2, 3.0, 0xFFF1DA, -0.4, 1.1, -0.4); box(g, 3.8, 0.2, 3.2, 0xFFFFFF, -0.4, 2.3, -0.4); box(g, 3.6, 2.0, 3.0, 0xFFD8C0, -0.4, 3.4, -0.4);
    const sh = new THREE.Shape(); sh.moveTo(-2.1, 0); sh.lineTo(2.1, 0); sh.lineTo(0, 1.6); sh.closePath(); const rf = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 3.4, bevelEnabled: false }), new THREE.MeshStandardMaterial({ color: 0xC8283A, roughness: 0.6 }));
    rf.position.set(-0.4, 4.4, -2.1); rf.castShadow = true; g.add(rf); box(g, 0.1, 0.1, 3.5, 0xFFFFFF, -0.4, 6.0, -0.4); for (const k of [-1, 1]) box(g, 2.6, 0.18, 3.5, 0xFFFFFF, -0.4 + k * 1.05, 5.25, -0.4, { rz: k * -0.65 });
    door(g, -0.4, 0, 1.12, 0.8, 1.4, 0x2E8A4E); tor(g, 0.25, 0.07, 0x2E8A4E, -0.4, 1.75, 1.16); for (const x of [-1.6, 0.8]) win(g, x, 1.3, 1.11, 0.6, 0.6); for (const x of [-1.5, -0.4, 0.7]) win(g, x, 3.5, 1.11, 0.55, 0.6);
    for (const y of [2.42, 4.45]) bulbs(g, Array.from({ length: 10 }, (_, q) => [-2.2 + q * 0.4, y - (q % 2) * 0.12, 1.15]), 0.08);
    bulbs(g, Array.from({ length: 9 }, (_, q) => [-2.4 + q * 0.5, 4.5 + (q < 5 ? q : 8 - q) * 0.4, 1.32]), 0.08);
    const t = group(); t.position.set(1.95, 0, 1.1); g.add(t); cyl(t, 0.15, 0.15, 0.5, 0x6A3A1A, 0, 0.25, 0); for (let q = 0; q < 3; q++) cone(t, 1.0 - q * 0.25, 1.2, 0x2E8A4E, 0, 0.9 + q * 0.75, 0);
    starSolid(t, 0.3, 0.12, 0xFFD32A, 0, 3.15, 0, { glow: 1.2 }); bulbs(t, Array.from({ length: 10 }, (_, q) => { const a = q * 1.9, y = 0.7 + q * 0.22, r = 0.85 - q * 0.07; return [Math.cos(a) * r, y, Math.sin(a) * r]; }), 0.07);
    const sm = group(); sm.position.set(-2.4, 0, 1.8); g.add(sm); sph(sm, 0.62, 0xFFFFFF, 0, 0.6, 0, { seg: 16 }); sph(sm, 0.45, 0xFFFFFF, 0, 1.5, 0, { seg: 16 }); sph(sm, 0.32, 0xFFFFFF, 0, 2.2, 0, { seg: 14 });
    cone(sm, 0.06, 0.35, 0xFF8A1E, 0, 2.2, 0.45, { rx: PI / 2 }); for (const k of [-1, 1]) sph(sm, 0.05, 0x1A1A22, k * 0.11, 2.3, 0.28, { seg: 6 }); cyl(sm, 0.28, 0.3, 0.35, 0x1A1A22, 0, 2.6, 0); box(sm, 0.75, 0.12, 0.25, 0xE0394F, 0, 1.85, 0.15);
    for (const k of [-1, 1]) box(sm, 0.6, 0.05, 0.05, 0x6A3A1A, k * 0.6, 1.55, 0, { rz: k * 0.5 });
    box(g, 6.0, 0.06, 5.4, 0xFFFFFF, 0, 0.03, 0);
    return { g, top: 6.2 }; };

  // ---------- @emiemili14: «дом в виде аэрогриля» — a big air fryer: a glass basket drawer, a glowing display, a door in the basket ----------
  B.airFryer = () => { const g = group();
    box(g, 3.4, 3.8, 3.2, 0x2A2A32, 0, 2.0, 0, { r: 0.5, rough: 0.35 }); for (const [x, z] of [[-1.3, -1.2], [1.3, -1.2], [-1.3, 1.2], [1.3, 1.2]]) cyl(g, 0.2, 0.2, 0.2, 0x1A1A1E, x, 0.1, z);
    box(g, 3.0, 1.7, 0.4, 0x3A3A44, 0, 1.15, 1.6, { r: 0.2 }); box(g, 2.2, 0.9, 0.05, 0xFFB04A, 0, 1.25, 1.82, { glow: 0.7, transparent: 0.7 });
    for (let q = 0; q < 6; q++) box(g, 0.16, 0.5, 0.1, 0xFFD36E, -0.8 + q * 0.32, 1.2, 1.76, { glow: 0.5, rz: (q % 2 ? 0.2 : -0.2) });
    box(g, 1.8, 0.3, 0.4, 0x1A1A1E, 0, 2.15, 1.95, { r: 0.1 }); door(g, 0.9, 0.3, 1.81, 0.5, 0.75, 0x1A1A1E);
    box(g, 2.0, 0.9, 0.05, 0x101418, 0, 3.15, 1.62); plate(g, '200°', 0, 3.2, 1.66, 1.3, 0.55, '#101418', '#4AD8FF', 'bold 40px Inter'); for (const x of [-0.75, 0.75]) sph(g, 0.12, 0x4AD8FF, x, 2.85, 1.66, { seg: 8, glow: 1.5 });
    for (let q = 0; q < 5; q++) box(g, 2.0, 0.05, 0.1, 0x1A1A1E, 0, 3.95, -1.0 + q * 0.4); win(g, -1.71, 2.9, 0, 0.6, 0.6, -PI / 2); win(g, 1.71, 2.9, 0, 0.6, 0.6, PI / 2);
    return { g, top: 4.4 }; };

  // ---------- @saltanat.mendibaeva88: «дом мечеть» ----------
  B.mosqueSaltanat = () => B.mosque(0x2A9AD8, 0xFFFFFF, 4);

  // ---------- @qanat_16: «дом в виде Бравл Старс» — a chunky game-style house: purple walls, a yellow roof with black edges, a spinning star and green gems ----------
  B.brawlHouse = () => { const g = group();
    box(g, 4.0, 2.8, 3.4, 0x6A3AC8, 0, 1.4, 0); box(g, 4.4, 0.6, 3.8, 0xFFD32A, 0, 3.1, 0); box(g, 4.5, 0.12, 3.9, 0x1A1A22, 0, 2.8, 0); box(g, 4.5, 0.12, 3.9, 0x1A1A22, 0, 3.4, 0);
    for (const x of [-1.95, 1.95]) for (const z of [-1.65, 1.65]) box(g, 0.2, 2.8, 0.2, 0x1A1A22, x, 1.4, z);
    door(g, 0, 0, 1.72, 0.8, 1.4, 0xFFD32A); for (const x of [-1.3, 1.3]) win(g, x, 1.7, 1.72, 0.6, 0.6);
    plate(g, 'BRAWL', 0, 3.1, 1.92, 2.4, 0.5, '#1A1A22', '#FFD32A', 'bold 44px Inter');
    const st = group(); st.position.set(0, 4.6, 0); g.add(st); starSolid(st, 0.9, 0.35, 0xFFD32A, 0, 0, 0, { glow: 0.8 }); spin(st, 0.9);
    for (const [x, z] of [[-2.4, 2.2], [2.4, 2.3], [2.5, -1.8]]) { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.4), new THREE.MeshStandardMaterial({ color: 0x3AE88A, emissive: 0x1AB85A, emissiveIntensity: 0.6, roughness: 0.2 })); m.position.set(x, 0.6, z); m.scale.y = 1.4; m.castShadow = true; g.add(m); }
    return { g, top: 5.8 }; };

  // ---------- the towers: 10 000 000 floors, 30 floors, «самый высокий дом», 700 floors ----------
  B.tower10M = () => K.tower(0x2A6AD8, 30, '10 000 000', (g, y) => { // for @jumaliew.z
    for (let q = 0; q < 3; q++) box(g, 3.2 - q * 0.8, 1.2, 3.2 - q * 0.8, 0x2A6AD8, 0, y + 0.6 + q * 1.2, 0); cyl(g, 0.06, 0.06, 2.4, 0xE8E8F0, 0, y + 4.8, 0); sph(g, 0.18, 0xFF3A3A, 0, y + 6.0, 0, { glow: 2 }); }, 4.6);
  B.tower30 = () => K.tower(0xFF8AB0, 12, '30', (g, y) => { const h = group(); h.position.y = y + 1.5; g.add(h); heart(h, 0, 0, 0, 1.0, 0xFF3A6A, 0.5, { glow: 0.6 }); spin(h, 0.8); }); // for @1.aitolkun «дом 30 этажей»
  B.tallestTower = () => { const m = K.tower(0xFFC83A, 34, '№1', (g, y) => { // for @kanymzanemilbekova: «самый высокий дом» — taller than every tower in town, a golden spire and a star
      for (let q = 0; q < 3; q++) box(g, 3.4 - q * 0.9, 1.0, 3.4 - q * 0.9, 0xFFC83A, 0, y + 0.5 + q * 1.0, 0, { metal: 0.4 }); cone(g, 0.5, 3.0, 0xFFE07A, 0, y + 4.5, 0, { metal: 0.6 });
      const s = group(); s.position.y = y + 6.6; g.add(s); starSolid(s, 0.7, 0.3, 0xFFFFFF, 0, 0, 0, { glow: 1.5 }); spin(s, 0.8); }, 4.4);
    plate(m.g, 'САМЫЙ ВЫСОКИЙ', 0, 3.0, 2.23, 3.8, 0.55, '#1A1D44', '#FFD36E'); return { g: m.g, top: m.top + 4 }; };
  B.tower700 = () => K.tower(0x3AB89A, 22, '700', (g, y) => { const h = group(); h.position.y = y + 1.4; g.add(h); starSolid(h, 1.0, 0.4, 0xFFD32A, 0, 0, 0, { glow: 1.0 }); spin(h, 0.8); }); // for @carnaj2015

  // ---------- @eveline57892: «я — большой Патрик в центре города»: a giant pink starfish in flower shorts on the central square ----------
  B.patrickGiant = () => { const g = group();
    cyl(g, 4.2, 4.5, 0.5, 0xF2DCA0, 0, 0.25, 0, { seg: 40 }); cyl(g, 2.4, 2.6, 0.8, 0xFFC0D0, 0, 0.9, 0, { seg: 32 });
    const p = group(); p.position.set(0, 1.0, 0); p.scale.setScalar(2.4); g.add(p);
    starSolid(p, 1.3, 0.6, 0xFF8AB0, 0, 1.6, 0); box(p, 1.4, 0.5, 0.7, 0x7CE38B, 0, 0.9, 0.05);
    for (const [x, y] of [[-0.35, 0.95], [0.35, 0.95], [0, 0.8]]) sph(p, 0.12, 0xB48AF2, x, y, 0.42, { seg: 8 });
    eyes(p, 0, 2.1, 0.32, 0.8, 0.25); for (const k of [-1, 1]) box(p, 0.25, 0.04, 0.04, 0x1A1A22, k * 0.22, 2.42, 0.36, { rz: k * -0.3 });
    tor(p, 0.25, 0.05, 0x8A1A3A, 0, 1.75, 0.33, { arc: PI, rz: PI });
    plate(g, 'Патрик', 0, 0.9, 2.62, 1.8, 0.5, '#FF6FA8', '#FFFFFF');
    for (let q = 0; q < 10; q++) { const a = q / 10 * PI * 2; sph(g, 0.3, [0xFF9AB8, 0xFFD36E, 0xB48AF2][q % 3], Math.cos(a) * 3.5, 0.6, Math.sin(a) * 3.5, { seg: 10 }); }
    return { g, top: 9.0 }; };
}
