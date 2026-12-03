// THE SCORE — single source of truth for music AND picture.
// Globetown, episode 5 (layout preview): the episode-4 town becomes an island in a frozen river; bridges lead to a
// new ring district with an ice rink, a Christmas market, light arches over the streets and fir trees in garlands.
// The first new house is the gingerbread house for @elmira_petrosyan_2509.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const DATA = node ? require('./data.js') : globalThis.DATA5;
  const { m, makeClock, placeBar, makeChords } = MU;

  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const WIDE = W / H > 1.2;
  const clock = makeClock({ bpm: 112, offset: 0.3 });
  const { T, BEAT } = clock;

  const B = { expand: 1, first: 6, cta: 8, end: 9 };
  const DURATION = T(B.end) + 0.6;
  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' },
    Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
  }, Array.from({ length: 10 }, (_, b) => [b, 0, 4, ['F', 'Dm', 'Bb', 'C'][b % 4]]));
  const musicbox = placeBar(clock, [['C6', 0, 2], ['A5', 2, 1], ['C6', 3, 1], ['F6', 4, 3], ['E6', 7, 1]], 0);

  // ---------- the map: 56x56; the episode-4 town (44x44) in the middle at offset 6 ----------
  const T4 = DATA.town4;
  const O = 6, IN = T4.N, N = IN + 2 * O;
  const ring = (i, j) => Math.max(O - i, O - j, i - (O + IN - 1), j - (O + IN - 1)); // 0 or less = the old town
  const inOld = (i, j) => ring(i, j) <= 0;
  const isWater = (i, j) => { const r = ring(i, j); return r === 1 || r === 2; }; // the frozen river around the old town
  const ROWS = T4.ROWS.map((r) => r + O), COLS = T4.COLS.map((c) => c + O); // the old streets, carried over the bridges
  const RR = 4; // the new ring road
  const onRing = (i, j) => ring(i, j) === RR;
  const isRoad = (i, j) => ROWS.includes(j) || COLS.includes(i) || onRing(i, j);
  const isBridge = (i, j) => isWater(i, j) && (ROWS.includes(j) || COLS.includes(i));
  // which way a road tile runs: 'i' (along i), 'j' (along j) or 'x' (a crossing)
  const roadAxis = (i, j) => {
    const a = ROWS.includes(j) || (onRing(i, j) && (j === O - RR || j === O + IN - 1 + RR));
    const b = COLS.includes(i) || (onRing(i, j) && (i === O - RR || i === O + IN - 1 + RR));
    return a && b ? 'x' : a ? 'i' : 'j';
  };
  const sh = (p) => [p[0] + O, p[1] + O];
  const decor = Object.fromEntries(Object.entries(T4.decor).map(([k, v]) => [k, sh(v)]));
  const key = (i, j) => i + ',' + j;

  // ---------- the new district's furniture ----------
  const E = O + IN - 1; // last old index
  const props = [];
  const used = new Set();
  const put = (kind, i, j, w = 1) => { for (let a = 0; a < w; a++) for (let b = 0; b < w; b++) used.add(key(i + a, j + b)); props.push({ kind, at: [i, j], w }); };
  // front (high i, high j) is what the camera sees best: the rink, the market and the big fir go there
  put('rink', E + 5, E - 14, 2);
  for (let q = 0; q < 4; q++) put('stall', E + 5 - 0 + (q % 2), E - 22 + Math.floor(q / 2) * 2 - q % 2 * 0);
  put('bigFir', E - 12, E + 5); put('bigFir', E + 5, E - 4); put('bigFir', O - 6, O + 20); put('bigFir', O + 22, O - 6);
  put('snowman', E + 6, E - 9); put('snowman', E - 18, E + 6); put('snowman', O - 5, E - 6);
  put('carousel', E - 26, E + 5, 2);
  // light arches over the ring road and at the bridge heads
  const arches = [];
  for (const c of COLS) { arches.push([c, E + RR]); arches.push([c, O - RR]); }
  for (const r of ROWS) { arches.push([E + RR, r]); arches.push([O - RR, r]); }

  const trees = T4.trees.map(sh);
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const r = ring(i, j);
    if (r < 3 || isRoad(i, j) || used.has(key(i, j))) continue;
    if (r === 6 ? U.hash(i, j, 29) > 0.45 : U.hash(i, j, 29) > 0.86) trees.push([i, j]);
  }

  // ---------- residents ----------
  const FIRST = '@elmira_petrosyan_2509';
  const old = T4.houses.filter((h) => h.name !== FIRST).map((h) => ({ ...h, lot: sh(h.lot), t: -1, light: -1 }));
  const treeSet = new Set(trees.map(([i, j]) => key(i, j)));
  const taken = new Set(old.map((h) => key(...h.lot)));
  const near = (i, j) => [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].some(([a, b]) => taken.has(key(i + a, j + b)));
  const byRoad = (i, j) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => isRoad(i + a, j + b) && !isWater(i + a, j + b));
  const free = (i, j) => ring(i, j) >= 3 && i < N - 1 && j < N - 1 && i > 0 && j > 0 && !isRoad(i, j) && !used.has(key(i, j)) && !treeSet.has(key(i, j)) && !taken.has(key(i, j)) && !near(i, j) && byRoad(i, j);
  // the first house: on the front side, right across the bridge from the old town's centre
  const firstLot = (() => { let best = null, bd = 1e9; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (free(i, j)) { const d = Math.hypot(i - (E + 3), j - (E + 3)) + Math.abs(i - j) * 0.6; if (d < bd) { bd = d; best = [i, j]; } } return best; })();
  taken.add(key(...firstLot));
  const lots = []; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (free(i, j)) lots.push([i, j]);

  const houses = [
    ...old,
    { name: FIRST, style: 'gingerBrown', kind: 'chick', lot: firstLot, t: T(B.first), light: T(B.first) + BEAT },
  ];
  const ev = {
    houses, expand: T(B.expand), chick: T(B.first), custom0: T(B.end) + 10, plain0: T(B.end) + 10, lastPlain: T(B.end) + 10,
    cta: T(B.cta), end: T(B.end), firstTitle: 'Пряничный домик!', vo: [], intro: [99, 99, 99, 99], midCap: 99, pognali: 99, cap1: 99, cap2: 99, cap2b: 99, cap2c: 99, cap3: 99, menu: [],
  };
  const markers = { expand: ev.expand, first: ev.chick };
  const houseNotes = [];
  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, DURATION, clock, T, BEAT, B, m, chords, chordAt, musicbox, houseNotes, N, O, O3: IN, IN, ROWS, COLS, ring, inOld, isRoad, isWater, isBridge, roadAxis, decor, trees, props, arches, freeLots: lots, ev, markers, towerH: T4.towerH, preview: true };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
