// THE SCORE — single source of truth for music AND picture.
// Globetown, episode 3: the town from episode 2 -> the map grows to 16x16 -> 27 ordered houses one per beat
// (the camera follows the build cursor) -> a 500-storey tower hits the glass of the globe -> a wave of
// ordinary houses for everyone else -> call to action.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock, placeBar, makeChords } = MU;

  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const WIDE = W / H > 1.2;
  const clock = makeClock({ bpm: 96, offset: 0.3 }); // 1 beat = 0.625s, 1 bar = 2.5s
  const { T, BEAT } = clock;

  // ---------- timeline (bars) ----------
  const B = {
    expand: 2, // the map grows
    custom: 3, // first ordered house, right as the new land settles
    tower: 10, // the 500-storey tower starts growing
    hit: 11, // ...and hits the glass
    wave: 12, // everyone else moves in, one by one, twice as fast
    cta: 15, // call to action
    end: 18,
  };
  const DURATION = T(B.end) + 1.8; // the voiceover's last line and laugh end ~T(B.end)+2.8

  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' },
    Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
    C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Gm: { notes: ['Bb3', 'D4', 'G4'], bass: 'G1' },
    Fmaj9: { notes: ['A3', 'C4', 'E4', 'G4'], bass: 'F1' },
  }, [
    [0, 0, 4, 'F'], [1, 0, 4, 'Dm'], [2, 0, 4, 'Bb'], [3, 0, 4, 'C'],
    [4, 0, 4, 'F'], [5, 0, 4, 'Dm'], [6, 0, 4, 'Bb'], [7, 0, 4, 'C'],
    [8, 0, 4, 'F'], [9, 0, 4, 'Dm'], [10, 0, 4, 'Gm'], [11, 0, 4, 'C'],
    [12, 0, 4, 'F'], [13, 0, 4, 'Dm'], [14, 0, 4, 'Bb'], [15, 0, 4, 'F'], [16, 0, 2, 'Bb'], [16, 2, 2, 'C'], [17, 0, 2, 'Dm'], [17, 2, 2, 'C'], [18, 0, 4, 'Fmaj9'],
  ]);

  // music-box lullaby (8th grid: [note, start8th, dur8ths]) — intro and outro only; the houses are the melody in between
  const TUNE = {
    0: [['C6', 0, 2], ['A5', 2, 1], ['C6', 3, 1], ['F6', 4, 3], ['E6', 7, 1]],
    1: [['D6', 0, 2], ['A5', 2, 1], ['D6', 3, 1], ['F6', 4, 2], ['E6', 6, 1], ['D6', 7, 1]],
    16: [['F6', 0, 2], ['E6', 2, 1], ['C6', 3, 1], ['A5', 4, 2], ['C6', 6, 2]],
    17: [['D6', 0, 2], ['F6', 2, 2], ['E6', 4, 2], ['G6', 6, 2]],
  };
  const musicbox = [
    ...placeBar(clock, TUNE[0], 0), ...placeBar(clock, TUNE[1], 1),
    ...placeBar(clock, TUNE[16], 16), ...placeBar(clock, TUNE[17], 17),
    { t: T(18), dur: 2, midi: m('F6') },
  ];

  // ---------- the map: 16x16; the episode-2 town (10x10) sits in the middle at offset 3 ----------
  const N = 24, O = 7;
  const ROWS = [2, 6, 10, 14, 18, 22], COLS = [3, 12, 20]; // streets (j = row) and avenues (i = col); 10, 14 and 12 are the old town's
  const inOld = (i, j) => i >= O && j >= O && i < O + 10 && j < O + 10;
  const isRoad = (i, j) => ROWS.includes(j) || COLS.includes(i);
  const decor = { bigTree: [9 + O, 0 + O], snowman: [0 + O, 9 + O], sign: [N - 1, N - 1] };
  const key = (i, j) => i + ',' + j;
  const isDecor = (i, j) => Object.values(decor).some(([a, b]) => a === i && b === j);

  // trees: the episode-2 trees stay where they were; the new land gets its own
  const ep2Lots = [[2, 2], [8, 6], [4, 8], [1, 6], [6, 4], [6, 2], [2, 4], [4, 2], [4, 4], [1, 2], [7, 4], [8, 2], [2, 8], [6, 8], [8, 8], [4, 6], [2, 6], [7, 6]];
  const ep2Lot = new Set(ep2Lots.map(([i, j]) => key(i + O, j + O)));
  const trees = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    if (isRoad(i, j) || isDecor(i, j)) continue;
    if (inOld(i, j)) {
      const a = i - O, b = j - O;
      if (ep2Lot.has(key(i, j)) || (a === 9 && b === 9)) continue;
      if (a === 0 || b === 0 || a === 9 || b === 9 ? U.hash(a, b, 7) > 0.35 : U.hash(a, b, 7) > 0.8) trees.push([i, j]);
    } else if (i === 0 || j === 0 || i === N - 1 || j === N - 1 ? U.hash(i, j, 17) > 0.4 : U.hash(i, j, 17) > 0.86) trees.push([i, j]);
  }
  const treeSet = new Set(trees.map(([i, j]) => key(i, j)));

  // ---------- residents ----------
  const old = [ // episode 1-2 residents, standing from the first frame
    ['@__.kismat__', [2, 2], 'cottage'], ['@dasha38636', [8, 6], 'igloo'], ['@aylinka6752', [4, 8], 'gingerbread'],
    ['@manasbekova_ayzirek', [1, 6], 'mushroom'], ['@divi_homestay', [6, 4], 'aframe'], ['@claudia_vazquez1333', [6, 2], 'modern'],
  ].map(([name, [i, j], style]) => ({ name, lot: [i + O, j + O], style, kind: 'old', t: -1, light: -1 }));

  // ordered houses, in the order the camera visits them (sorted around the town below)
  const custom = [
    ['@rai43511', 'zombie'], ['@ksnv_n', 'izba'], ['@saaina67.52', 'cakeTiers'], ['@akmaralernisbekova', 'gingerBrown'],
    ['@_gonch.22_', 'dollhouse'], ['@aripovvv_life', 'bakery'], ['@_.annashults._', 'fairy'], ['@alimov04._', 'burger'],
    ['@amixxjn', 'goggle'], ['@randoms_in_bs', 'cakeBlock'], ['@zhenia_ultra_molnia', 'liberty'], ['@jellyfish.2210200', 'hamster'],
    ['@zlata_dancesport', 'greenMushroom'], ['@frissonsr', 'fox'], ['@fatiska40', 'brazil'], ['@aruuke11485', 'snowmanA'],
    ['@egorsycujy', 'kremlin'], ['@ladymary_nt', 'star'], ['@davletovak95', 'heart'], ['@behemirrone', 'pineapple'],
    ['@shmik.k', 'dog'], ['@leyla66301', 'penguin'], ['@xb_a_x_a', 'castle'], ['@sorkdiez', 'snowmanB'],
    ['@mayklazzk', 'beanie'], ['@dnilchrdntsv', 'observatory'], ['@nurlismairambek', 'truck'],
  ];
  const tower = ['@s_ansaarr', 'tower'];
  const plain = [
    '@novoselova0_0', '@i_berdnikovaa', '@mrs.icebaby', '@anzhelika.sarkisyaan', '@_.victoria_dashenko._', '@lizok_elisabet',
    '@inzhila373', '@lera_lovelov', '@_gnev_2005', '@muktarova.x_', '@parsiyevagozal', '@sofikso', '@vavalera015',
    '@anyshaall', '@b_yaseka', '@ore_ore1', '@danko.939', '@igor__borsch', '@monstiez_lina', '@_aitmyrzawvs.1',
    '@sheep.943120', '@susanna14771',
  ];

  // ---------- lots: next to a road, never touching another house ----------
  const taken = new Set(old.map((h) => key(...h.lot)));
  // a free tile all around every house, so nothing stands back to back
  const near = (i, j) => [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].some(([a, b]) => taken.has(key(i + a, j + b)));
  const byRoad = (i, j) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => isRoad(i + a, j + b));
  const cands = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    if (isRoad(i, j) || isDecor(i, j) || treeSet.has(key(i, j)) || taken.has(key(i, j)) || !byRoad(i, j)) continue;
    cands.push([i, j]);
  }
  const C = (N - 1) / 2;
  cands.sort((a, b) => Math.hypot(a[0] - C, a[1] - C) - Math.hypot(b[0] - C, b[1] - C) || U.hash(a[0], a[1], 5) - U.hash(b[0], b[1], 5));
  const pick = (filter) => {
    const c = cands.find((p) => !taken.has(key(...p)) && !near(...p) && (!filter || filter(p)));
    if (!c) throw new Error('out of lots');
    taken.add(key(...c));
    return c;
  };
  // the tower: front-centre, so it can reach the top of the globe
  const towerLot = pick(([i, j]) => i + j >= N - 1 && i + j <= N + 3 && Math.abs(i - j) <= 4);
  // ordered houses: the 27 lots nearest the middle, then visited in a loop around the town
  const customLots = custom.map(() => pick());
  const ang = ([i, j]) => Math.atan2((i + j) - 2 * C, ((i - j) * 2)); // screen angle around the centre
  customLots.sort((a, b) => ang(a) - ang(b));
  const plainLots = plain.map(() => pick());
  plainLots.sort((a, b) => ang(a) - ang(b)); // the camera tours the outer ring
  const spare = cands.filter((p) => !taken.has(key(...p)) && !near(...p)).slice(0, 14); // free "+" lots for the call to action

  const t0 = T(B.custom);
  const houses = [
    ...old,
    ...custom.map(([name, style], k) => ({ name, style, kind: 'custom', lot: customLots[k], t: t0 + k * BEAT, light: t0 + k * BEAT + BEAT / 2 })),
    { name: tower[0], style: 'tower', kind: 'tower', lot: towerLot, t: T(B.tower), light: T(B.hit), grow: [T(B.tower), T(B.hit)] },
    // everyone else: a fast wave from the middle outwards
    ...plain.map((name, k) => ({ name, style: 'plain', kind: 'plain', lot: plainLots[k], t: T(B.wave) + k * BEAT / 2, light: 0 })),
  ];
  houses.forEach((h) => { if (h.kind === 'plain') h.light = h.t + 0.15; });

  const ev = {
    houses,
    expand: T(B.expand),
    hit: T(B.hit),
    wave: T(B.wave),
    cta: T(B.cta),
    end: T(B.end),
    // voiceover: the user's recording (voice/ep3-voice.mp3), cut at its pauses into greeting / "Заселяемся!" / call to action
    vo: [
      { t: 0.2, file: 'voice/ep3-intro.wav', text: 'Ого! Нас уже пятьдесят! Городу стало тесно — расширяем карту!' },
      { t: T(B.wave) - 0.15, file: 'voice/ep3-mid.wav', text: 'Заселяемся!' },
      { t: T(B.cta), file: 'voice/ep3-cta.wav', text: 'Не успел попасть в город? Подписывайся и напиши в комментариях, какой дом тебе построить! Построю в следующей серии!' },
    ],
    intro: [0.2, 0.2 + 1.2, 0.2 + 3.25, 0.2 + 4.75], // "Ого!" / "Нас уже 50!" / "Городу стало тесно" / "расширяем карту!"
    zaselyaemsya: T(B.wave) - 0.15 + 0.1,
    cap1: T(B.cta) + 0.1, // "Не успел попасть в город?"
    cap2: T(B.cta) + 1.7, // "Подписывайся"
    cap2b: T(B.cta) + 2.7, // "и напиши в комментах,"
    cap2c: T(B.cta) + 3.9, // "какой дом построить!"
    cap3: T(B.cta) + 5.7, // "Построю в следующей серии!"
    menu: [0, 1, 2, 3].map((b) => T(B.cta + 1, b)),
  };
  // land notes for the ordered houses: a rising-and-falling pentatonic line, one per beat
  const PENTA = ['C6', 'D6', 'F6', 'G6', 'A6', 'C7', 'A6', 'G6', 'F6', 'D6'];
  const houseNotes = houses.filter((h) => h.kind === 'custom').map((h, k) => ({ t: h.t, midi: m(PENTA[k % PENTA.length]) }));

  const markers = { expand: ev.expand, wave: ev.wave, end: ev.end, hit: { t: ev.hit, sync: 'av' }, cta: ev.cta };
  houses.filter((h) => h.kind === 'custom').forEach((h, k) => { if (k % 9 === 0) markers['house' + (k + 1)] = h.t; }); // name only: the camera glides, so there is no single picture cut to measure

  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, DURATION, clock, T, BEAT, B, m, chords, chordAt, musicbox, houseNotes, N, O, ROWS, COLS, inOld, isRoad, decor, trees, spare, ev, markers };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
