// THE SCORE — single source of truth for music AND picture.
// Globetown, episode 4: the episode-3 town -> the map grows to 40x40 -> the yellow chick house lands first ->
// every liked comment gets its ordered house, one per eighth note, the camera riding along the streets ->
// everyone else moves in one by one, very fast -> call to action.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const DATA = node ? require('./data.js') : globalThis.DATA4;
  const { m, makeClock, placeBar, makeChords } = MU;

  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const WIDE = W / H > 1.2;
  const clock = makeClock({ bpm: 112, offset: 0.3 }); // 1 beat = 0.536s, 1 bar = 2.14s
  const { T, BEAT } = clock;
  const E8 = BEAT / 2, E32 = BEAT / 8;

  // ---------- voiceover (the user's recording, cut at its pauses); times are where each part starts ----------
  const VO = { intro: 0.2, mid: null, cta: null }; // mid / cta are set from the timeline below

  // ---------- timeline (bars) ----------
  const B = { expand: 1.6, chick: 3.5, custom: 4.5, plain: 13.5, cta: 19.25, end: 23 };
  const nCustom = 68;
  const tCustom0 = T(B.custom), tPlain0 = T(B.plain);
  const DURATION = T(B.end) + 0.6; // the call to action and its laugh end ~T(B.end)-0.8

  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' },
    Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
    C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Gm: { notes: ['Bb3', 'D4', 'G4'], bass: 'G1' },
    Fmaj9: { notes: ['A3', 'C4', 'E4', 'G4'], bass: 'F1' },
  }, [
    ...Array.from({ length: 23 }, (_, b) => [b, 0, 4, ['F', 'Dm', 'Bb', 'C'][b % 4]]),
    [23, 0, 4, 'Fmaj9'],
  ]);

  const TUNE = {
    0: [['C6', 0, 2], ['A5', 2, 1], ['C6', 3, 1], ['F6', 4, 3], ['E6', 7, 1]],
    1: [['D6', 0, 2], ['A5', 2, 1], ['D6', 3, 1], ['F6', 4, 2], ['E6', 6, 1], ['D6', 7, 1]],
    21: [['F6', 0, 2], ['E6', 2, 1], ['C6', 3, 1], ['A5', 4, 2], ['C6', 6, 2]],
    22: [['D6', 0, 2], ['F6', 2, 2], ['E6', 4, 2], ['G6', 6, 2]],
  };
  const musicbox = [
    ...placeBar(clock, TUNE[0], 0), ...placeBar(clock, TUNE[1], 1),
    ...placeBar(clock, TUNE[21], 21), ...placeBar(clock, TUNE[22], 22),
    { t: T(23), dur: 2, midi: m('F6') },
  ];

  // ---------- the map: 40x40; the episode-3 town (24x24) sits in the middle at offset 8 ----------
  const N = 44, O = 10, O3 = 24, D3 = O - 8; // town3 data was exported at offset 8
  const ROWS = [2, 7, 12, 16, 20, 24, 28, 32, 37, 41], COLS = [4, 13, 22, 30, 38]; // 12..32 and 13/22/30 are the old town's
  const inOld = (i, j) => i >= O && j >= O && i < O + O3 && j < O + O3;
  const isRoad = (i, j) => ROWS.includes(j) || COLS.includes(i);
  const sh = (p) => [p[0] + D3, p[1] + D3];
  const town3 = { ...DATA.town3, houses: DATA.town3.houses.map((h) => ({ ...h, lot: sh(h.lot) })), trees: DATA.town3.trees.map(sh), decor: Object.fromEntries(Object.entries(DATA.town3.decor).map(([k, v]) => [k, sh(v)])) };
  const decor = town3.decor;
  const key = (i, j) => i + ',' + j;
  const isDecor = (i, j) => Object.values(decor).some(([a, b]) => a === i && b === j);

  const trees = town3.trees.map((p) => p.slice());
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    if (inOld(i, j) || isRoad(i, j)) continue;
    if (i === 0 || j === 0 || i === N - 1 || j === N - 1 ? U.hash(i, j, 23) > 0.4 : U.hash(i, j, 23) > 0.9) trees.push([i, j]);
  }
  const treeSet = new Set(trees.map(([i, j]) => key(i, j)));

  // ---------- residents ----------
  // everyone from episodes 1-3 stands from the first frame (the 500-storey tower too)
  const old = town3.houses.map((h) => ({ name: h.name, lot: h.lot, style: h.style, seed: h.seed, kind: h.style === 'tower' ? 'tower' : 'old', t: -1, light: -1 }));

  const chick = ['@sofikso', 'chick'];
  // every comment the author liked; consecutive requests land next to each other (the skyscrapers make a skyline)
  const custom = [
    ['@zhaniya_ulan', 'turtle'], ['@alanbaishakov', 'villa'], ['@borovaialeila', 'fluffy'], ['@velvetrose_2011', 'stocking'],
    ['@ksynia_mini', 'kitty'], ['@ilia74631', 'firHouse'], ['@chimis494', 'twoStorey'], ['@ajnadzik', 'swing'],
    ['@xax_lol544', 'twoStoreyNY'], ['@jyldyzkasagynova.n', 'nutJar'], ['@raikaxxh', 'guitar'], ['@lanaranoctis', 'twoStoreyPink'],
    ['@maryanna.like', 'cityHall'], ['@lil_dvachevskaya', 'crow'], ['@panda.011213', 'mandarin'], ['@lera_lovelov', 'heel'],
    ['@uliashaaaa67', 'firHouse'], ['@marzhan_dilmukhamedovna', 'firHouseB'], ['@lyua_esss', 'christmas'], ['@satybaldieva.milana', 'iceCream'],
    ['@arr_se2014', 'castle'], ['@alisa_bar_13', 'tikiHead'], ['@shax.lumi', 'castlePink'], ['@dari34921', 'gingerBrown'],
    ['@kamolowas_1', 'bowRed'], ['@b__shahina', 'sushi'], ['@adelkas00', 'ordinary'], ['@mastoritos28', 'cupNY'],
    ['@aliyr_kyzy2013', 'cat'], ['@jarkynai_aitmamatova', 'castleTree'], ['@anyshaall', 'gingerbread'], ['@shakush_04', 'strawberry'],
    ['@shuhratillaevv_xz', 'panda'], ['@qzbxq', 'treehouse'], ['@sofi26875', 'catGrey'], ['@mmorosiak', 'owl'],
    ['@polixzqq', 'cosy'], ['@viwi.viw1', 'bigCottage'], ['@mdsters_prvt', 'santa'], ['@xo444et', 'shark'],
    // the skyline
    ['@fedorkkq', 'burj'], ['@valyuk_shano_71rus', 'sky777'], ['@ailin96102', 'fireplaceTower'], ['@zumajymkanzarbekova', 'sky1000'], ['@katiusha80622', 'turtleTower'],
    ['@drakonduni', 'upsideBW'], ['@elmazik05032', 'waterDrop'], ['@shalko_menia', 'shaka'], ['@gvipp.l', 'upside'],
    ['@kareglaszaya', 'gingerXmas'], ['@fatima.magometova', 'whiteHouse'], ['@lika.nogaideli', 'khinkali'], ['@mane_isroyan', 'japan'],
    ['@kseniya_girlzzz', 'dedMoroz'], ['@dasha134382', 'star'], ['@erik88_id', 'burger'], ['@dinastiyal', 'bubble'],
    ['@angelinakot6674', 'oak'], ['@kamilka_kamilocha', 'bowPink'], ['@allbb.xwx', 'treehouseNY'], ['@veronikss_vass', 'sail'],
    ['@_fatii_887', 'catGinger'], ['@elina535726', 'avocado'], ['@pol_ik67', 'owlTree'], ['@4_je.ep_4', 'cup'],
    ['@mishgun_126', 'car'], ['@dilbarchon_karimova', 'snegurochka'], ['@erzenaaleksandrova', 'heart'],
  ];
  if (custom.length !== nCustom) throw new Error('custom count ' + custom.length);
  const plain = DATA.plain;

  // ---------- lots: free tiles, never touching another house, preferring the kerb ----------
  const taken = new Set(old.map((h) => key(...h.lot)));
  const near = (i, j) => [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].some(([a, b]) => taken.has(key(i + a, j + b)));
  const byRoad = (i, j) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => isRoad(i + a, j + b));
  const free = (i, j) => i >= 1 && j >= 1 && i < N - 1 && j < N - 1 && !isRoad(i, j) && !isDecor(i, j) && !treeSet.has(key(i, j)) && !taken.has(key(i, j)) && !near(i, j);
  const cands = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (free(i, j) && byRoad(i, j)) cands.push([i, j]);
  const ALL = []; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) ALL.push([i, j]);
  const take = (p) => { taken.add(key(...p)); return p; };
  // a walk: each new house goes on the nearest free kerb lot to the previous one (the camera never jumps far)
  const walk = (from) => {
    let best = null, bd = 1e9;
    for (const p of cands.length && cands.some((q) => free(...q)) ? cands : ALL) {
      if (!free(...p)) continue;
      const d = Math.hypot(p[0] - from[0], p[1] - from[1]) + U.hash(p[0], p[1], 5) * 0.3;
      if (d < bd) { bd = d; best = p; }
    }
    if (!best) throw new Error('out of lots');
    return take(best);
  };
  // the chick: front of the old town, on the first new street below it
  const chickLot = take(cands.filter(([i, j]) => free(i, j) && i + j >= O * 2 + O3 * 2 && i + j <= O * 2 + O3 * 2 + 6).sort((a, b) => Math.abs(a[0] - a[1]) - Math.abs(b[0] - b[1]))[0]);
  const customLots = []; let at = chickLot;
  for (let k = 0; k < nCustom; k++) { at = walk(at); customLots.push(at); }
  const plainLots = []; for (let k = 0; k < plain.length; k++) { at = walk(at); plainLots.push(at); }
  const spare = cands.filter((p) => free(...p)).slice(0, 10);

  const houses = [
    ...old,
    { name: chick[0], style: chick[1], kind: 'chick', lot: chickLot, t: T(B.chick), light: T(B.chick) + BEAT },
    ...custom.map(([name, style], k) => ({ name, style, kind: 'custom', lot: customLots[k], t: tCustom0 + k * E8, light: tCustom0 + k * E8 + 0.12 })),
    ...plain.map((name, k) => ({ name, style: 'plain', kind: 'plain', lot: plainLots[k], seed: 9000 + k * 13, t: tPlain0 + k * E32, light: tPlain0 + k * E32 + 0.1 })),
  ];
  const lastPlain = houses[houses.length - 1].t;

  VO.mid = tPlain0 - 2.15; // «Погнали!» lands on the first ordinary house
  VO.cta = T(B.cta);
  const ev = {
    houses,
    expand: T(B.expand),
    chick: T(B.chick),
    custom0: tCustom0,
    plain0: tPlain0,
    lastPlain,
    cta: T(B.cta),
    end: T(B.end),
    vo: [
      { t: VO.intro, file: 'voice/ep4-intro.wav', text: 'Сто-о-оп... Нас уже ТРИСТА?! Городу снова тесно! И первым заезжает... ЦЫПЛЁНОК!' },
      { t: VO.mid, file: 'voice/ep4-mid.wav', text: 'А теперь — ВСЕ остальные! Погнали!' },
      { t: VO.cta, file: 'voice/ep4-cta.wav', text: 'Не нашёл свой дом? Подписывайся и пиши в комментариях, какой дом тебе построить! До встречи в следующей серии!' },
    ],
    // captions (seconds); tuned to the recording once it arrives
    intro: [VO.intro + 0.5, VO.intro + 1.8, VO.intro + 3.5, VO.intro + 6.0], // «Сто-о-оп» / «Нас уже ТРИСТА?!» / «Городу снова тесно!» / «И первым заезжает...»
    midCap: VO.mid + 0.15, // «А теперь — ВСЕ остальные!»
    pognali: VO.mid + 2.15,
    cap1: T(B.cta) + 0.2, // «Не нашёл свой дом?»
    cap2: T(B.cta) + 1.45, // «Подписывайся
    cap2b: T(B.cta) + 2.4, // и пиши в комментариях,
    cap2c: T(B.cta) + 3.45, // КАКОЙ дом тебе построить!»
    cap3: T(B.cta) + 5.35, // «До встречи в следующей серии!»
    menu: [0, 1, 2, 3].map((b) => T(B.cta + 1, b)),
  };
  const PENTA = ['C6', 'D6', 'F6', 'G6', 'A6', 'C7', 'A6', 'G6', 'F6', 'D6'];
  const houseNotes = houses.filter((h) => h.kind === 'custom').map((h, k) => ({ t: h.t, midi: m(PENTA[k % PENTA.length]) }));

  const markers = { expand: ev.expand, chick: { t: ev.chick, sync: 'a' }, plain: ev.plain0, cta: ev.cta, end: ev.end };
  houses.filter((h) => h.kind === 'custom').forEach((h, k) => { if (k % 12 === 0) markers['house' + (k + 1)] = h.t; });

  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, DURATION, clock, T, BEAT, B, m, chords, chordAt, musicbox, houseNotes, N, O, O3, ROWS, COLS, inOld, isRoad, decor, trees, spare, ev, markers, towerH: town3.towerH };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
