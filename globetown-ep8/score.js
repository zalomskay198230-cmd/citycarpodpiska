// THE SCORE — single source of truth for music AND picture.
// Globetown, episode 8 (627 followers): the episode-7 town does not grow any more: it is full. The last free lots on the
// two back edges get the new orders; the first house is a brown dachshund for @gva_sad. At the end viewers vote where to build next.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const DATA = node ? require('./data.js') : globalThis.DATA8;
  const { m, makeClock, placeBar, makeChords } = MU;

  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const WIDE = W / H > 1.2;
  const clock = makeClock({ bpm: 112, offset: 0.3 });
  const { T, BEAT } = clock;

  const B = { expand: 1, first: 5, custom: 7, cta: 24, end: 32 };
  const DURATION = T(B.end) + 0.6;
  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' },
    Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
  }, Array.from({ length: 48 }, (_, b) => [b, 0, 4, ['F', 'Dm', 'Bb', 'C'][b % 4]]));
  const musicbox = placeBar(clock, [['C6', 0, 2], ['A5', 2, 1], ['C6', 3, 1], ['F6', 4, 3], ['E6', 7, 1]], 0);

  // ---------- the map: the episode-7 town as it is (76x76), nothing added ----------
  const T7 = DATA.town7;
  const N = T7.N, N6 = N, P7 = 0;
  const O = T7.O, IN = T7.IN;
  const ring = (i, j) => Math.max(O - i, O - j, i - (O + IN - 1), j - (O + IN - 1)); // 1-2 river, 4/9/14 ring roads
  const ringNew = () => 0;
  const inOld = () => true;
  const isWater = (i, j) => { const r = ring(i, j); return r === 1 || r === 2; };
  const ROWS = T7.ROWS, COLS = T7.COLS;
  const RINGS = [4, 9, 14];
  const onRing = (i, j) => RINGS.includes(ring(i, j));
  const isRoad = (i, j) => ROWS.includes(j) || COLS.includes(i) || onRing(i, j);
  const isBridge = (i, j) => isWater(i, j) && (ROWS.includes(j) || COLS.includes(i));
  const roadAxis = (i, j) => {
    const r = ring(i, j), lo = O - r, hi = O + IN - 1 + r, rg = onRing(i, j);
    const a = ROWS.includes(j) || (rg && (j === lo || j === hi));
    const b = COLS.includes(i) || (rg && (i === lo || i === hi));
    return a && b ? 'x' : a ? 'i' : 'j';
  };
  const sh = (p) => p;
  const decor = Object.fromEntries(Object.entries(T7.decor).map(([k, v]) => [k, sh(v)]));
  const key = (i, j) => i + ',' + j;

  // ---------- the new ring's furniture ----------
  const F = N - 1; // last index
  const props = T7.props.map((p) => ({ ...p }));
  const used = new Set();
  props.forEach((p) => { for (let a = 0; a < p.w; a++) for (let b = 0; b < p.w; b++) used.add(key(p.at[0] + a, p.at[1] + b)); });
  const arches = T7.arches.slice();
  const trees = T7.trees.slice();

  // ---------- residents ----------
  const FIRST = ['gva_sad', 'dachshund'];
  // houses rebuilt in place as what the resident asked for this time
  const INPLACE = [
    ['mrs.icebaby', 'alyosha'], ['akylaika26062016', 'bigKaaba'], ['keyart_draw', 'palette'], ['xweizy_', 'whiteBread'],
    ['susanna14771', 'messiHouse'], ['eldar_radoff', 'harryHouse'], ['mxamjr', 'tallestTower'], ['assemgul979', 'bananaBig'],
    ['manasbekova_ayzirek', 'snowTop'], ['demidova_naste4ka', 'whiteLights'], ['koketai6', 'mosqueTall'], ['inzhila373', 'dedMorozBig'],
    ['aylinka6752', 'pinkDream'],
  ];
  const MOVED = [];
  const NEWS = [
    ['listarbaby', 'gingerCookie'], ['ak6us1k', 'moneyHouse'], ['kittya_k1ss', 'shrimpTank'], ['eveline57892', 'ogre'],
    ['1__nizom__1', 'prettyD'], ['dashkinu_pyatnashki', 'catGreyWhite'], ['leonidushxgf', 'federation'], ['formiks_3d', 'printer3d'],
    ['_arsencheg_', 'blockHouse'], ['arushka.mikosh.erkosh', 'abuDhabiPlaza'], ['polinka_filatova', 'tower10000c'], ['saida_goroshkaa', 'whiteUSA'],
    ['niyazz.25', 'airport'], ['geo_krii', 'bluePalace'], ['dilbarchon_karimova', 'cakeLights'], ['safinazeytullaeva', 'catLights'],
    ['islamovagulnur', 'chairHouse'], ['as.siya835', 'watermelon'], ['alisskka11', 'fridgeLights'], ['aisa_beis', 'melonCottage'],
  ];
  const old = T7.houses.map((h) => ({ ...h, lot: sh(h.lot), kind: 'old', t: -1, light: -1 }));
  const byName = Object.fromEntries(old.map((h) => [h.name, h]));
  const taken = new Set(old.map((h) => key(...h.lot)));
  // the first house: right at the fir-tree square
  const firstLot = [F - 3, F - 3];
  taken.add(key(...firstLot));
  { const ti = trees.findIndex(([i, j]) => i === firstLot[0] && j === firstLot[1]); if (ti >= 0) trees.splice(ti, 1); }

  const inplace = INPLACE.map(([n, style]) => { const h = byName['@' + n]; if (!h) throw new Error('not in town: ' + n); return { name: h.name, style, lot: h.lot, old: h }; });
  const path = []; { let cur = firstLot; const left = inplace.slice(); while (left.length) { let bi = 0, bd = 1e9; left.forEach((h, q) => { const d = Math.hypot(h.lot[0] - cur[0], h.lot[1] - cur[1]); if (d < bd) { bd = d; bi = q; } }); const h = left.splice(bi, 1)[0]; path.push(h); cur = h.lot; } }

  // the last free lots: the outer kerb of the two back edges (i = 3 and j = 3), every other tile; a path from the left
  // end round the back corner to the right end
  const lotOK = (i, j) => !isRoad(i, j) && !used.has(key(i, j)) && !taken.has(key(i, j));
  const BK = 3;
  const edgeLots = (fix) => { const L = []; for (let s = BK + 3; s < F - 4; s++) { const [ii, jj] = fix === 'i' ? [BK, s] : [s, BK]; if (!lotOK(ii, jj)) continue; if (L.length && Math.abs(L[L.length - 1][fix === 'i' ? 1 : 0] - s) < 2) continue; L.push([ii, jj]); } return L; };
  const half = Math.ceil(NEWS.length / 2);
  const eI = edgeLots('i'), eJ = edgeLots('j');
  const pick = (L, n) => { const st = L.length / n; return Array.from({ length: n }, (_, q) => L[Math.floor(q * st + st / 2)]); }; // spread along the edge
  const A = pick(eI, half).reverse(), Bl = pick(eJ, NEWS.length - half);
  if (eI.length < half || eJ.length < NEWS.length - half) throw new Error('out of lots');
  const lots = [...A, ...Bl];
  const fresh = NEWS.map(([n, style], q) => ({ name: '@' + n, style, lot: lots[q] }));
  for (const h of fresh) { taken.add(key(...h.lot)); const ti = trees.findIndex(([i, j]) => i === h.lot[0] && j === h.lot[1]); if (ti >= 0) trees.splice(ti, 1); }

  const STEP = 2 * BEAT; // every ordered house gets two beats on screen
  const tCustom0 = T(B.custom);
  const order = [...path, ...fresh];
  const custom = order.map((h, k) => ({ name: h.name, style: h.style, kind: 'custom', lot: h.lot, t: tCustom0 + k * STEP, light: tCustom0 + k * STEP + BEAT * 0.5 }));
  path.forEach((h, k) => { if (h.old) h.old.until = custom[k].t - 0.3; });
  custom.forEach((h) => { if (MOVED.includes(h.name.slice(1)) && byName[h.name]) byName[h.name].until = h.t - 0.3; });
  const houses = [
    ...old,
    { name: '@' + FIRST[0], style: FIRST[1], kind: 'chick', lot: firstLot, t: T(B.first), light: T(B.first) + BEAT },
    ...custom,
  ];
  const lastCustom = custom[custom.length - 1].t;
  const NOTES = ['F5', 'A5', 'C6', 'D6', 'F6', 'G5', 'A5', 'C6'];
  const houseNotes = custom.map((h, k) => ({ midi: m(NOTES[k % NOTES.length]) }));
  const cta = T(B.cta);
  const ev = {
    houses, expand: T(B.expand), chick: T(B.first), custom0: tCustom0, plain0: DURATION + 10, lastPlain: DURATION + 10, lastCustom,
    cta, end: T(B.end), firstTitle: 'Милая такса!',
    vo: [{ file: 'voice/ep8-intro.wav', t: 0.35 }, { file: 'voice/ep8-mid.wav', t: tCustom0 - 1.68 }, { file: 'voice/ep8-cta.wav', t: cta }],
    intro: [0.35, 1.1, 3.58, 5.24, 7.55], midCap: tCustom0 - 1.68 + 0.17, pognali: tCustom0 - 1.68 + 1.94,
    cap1: cta + 0.5, cap2: cta + 4.55, opt: [cta + 5.95, cta + 7.07, cta + 8.37, cta + 9.5], vote: cta + 10.9, menu: [],
  };
  const markers = { expand: ev.expand, first: ev.chick, custom: tCustom0, cta };
  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, DURATION, clock, T, BEAT, B, m, chords, chordAt, musicbox, houseNotes, N, N6, P7, O, O3: IN, IN, ROWS, COLS, RINGS, ring, ringNew, inOld, isRoad, isWater, isBridge, roadAxis, decor, trees, props, arches, ev, markers, towerH: T7.towerH, preview: false };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
