// THE SCORE — single source of truth for music AND picture.
// Globetown, episode 1 (map view): empty island map -> build cursor -> two resident houses drop onto their lots.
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
  const DURATION = T(7) + 2.3; // ~20.1s: room for the laugh at the end of the voiceover

  const S = {
    intro: [0, T(2)], // the empty island map
    build: [T(2), T(5)], // five new houses, one every half bar
    cta: [T(5), DURATION], // the call to action
  };

  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' },
    Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
    C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Fmaj9: { notes: ['A3', 'C4', 'E4', 'G4'], bass: 'F1' },
  }, [
    [0, 0, 4, 'F'], [1, 0, 4, 'Dm'], [2, 0, 4, 'Bb'], [3, 0, 4, 'C'],
    [4, 0, 4, 'F'], [5, 0, 2, 'Bb'], [5, 2, 2, 'C'], [6, 0, 2, 'Dm'], [6, 2, 2, 'C'], [7, 0, 4, 'Fmaj9'],
  ]);

  // music-box lullaby (8th grid: [note, start8th, dur8ths])
  const TUNE = {
    0: [['C6', 0, 2], ['A5', 2, 1], ['C6', 3, 1], ['F6', 4, 3], ['E6', 7, 1]],
    1: [['D6', 0, 2], ['A5', 2, 1], ['D6', 3, 1], ['F6', 4, 2], ['E6', 6, 1], ['D6', 7, 1]],
    4: [['F6', 0, 2], ['E6', 2, 1], ['C6', 3, 1], ['A5', 4, 2], ['C6', 6, 2]],
    5: [['D6', 0, 2], ['F6', 2, 2], ['E6', 4, 2], ['G6', 6, 2]],
  };
  const musicbox = [
    ...placeBar(clock, TUNE[0], 0), ...placeBar(clock, TUNE[1], 1),
    ...placeBar(clock, TUNE[4], 4), ...placeBar(clock, TUNE[5], 5),
    { t: T(7), dur: 2, midi: m('F6') },
  ];

  // the island map: 7x7 iso tiles, a road along j = 3, lots beside it
  // the island map: 10x10 iso tiles; streets along j = 3 and j = 7, an avenue along i = 5
  const N = 10;
  const isRoad = (i, j) => j === 3 || j === 7 || i === 5;
  const lots = [
    [2, 2], [8, 6], [4, 8], [1, 6], [6, 4], [6, 2], // taken (see ev.houses)
    [2, 4], [4, 2], [4, 4], [1, 2], [7, 4], [8, 2], [2, 8], [6, 8], [8, 8], [4, 6], [2, 6], [7, 6], // free for new residents
  ];
  // New Year decorations and the town sign
  const decor = { bigTree: [9, 0], snowman: [0, 9], sign: [9, 9] };
  const H8 = (b, beat) => T(b, beat); // readability
  const ev = {
    // residents. existing ones stand from the first frame; new ones drop on the beat, their window lights a beat later
    houses: [
      { name: '@__.kismat__', t: -1, light: -1, lot: [2, 2], style: 'cottage', existing: true },
      { name: '@dasha38636', t: H8(2, 2), light: H8(2, 3), lot: [8, 6], style: 'igloo' }, // asked for an igloo
      { name: '@aylinka6752', t: H8(3, 0), light: H8(3, 1), lot: [4, 8], style: 'gingerbread' }, // asked for a pink house
      { name: '@manasbekova_ayzirek', t: H8(3, 2), light: H8(3, 3), lot: [1, 6], style: 'mushroom' }, // asked for a pink house
      { name: '@divi_homestay', t: H8(4, 0), light: H8(4, 1), lot: [6, 4], style: 'aframe' },
      { name: '@claudia_vazquez1333', t: H8(4, 2), light: H8(4, 3), lot: [6, 2], style: 'modern' },
    ],
    // the build cursor hops to the next lot an 8th after each window lights (each hop = a music-box note)
    cursor: [
      { t: T(2, 0), tile: [7, 7] }, { t: T(2, 1), tile: [8, 6] },
      { t: T(2, 3.5), tile: [4, 8] }, { t: T(3, 1.5), tile: [1, 6] }, { t: T(3, 3.5), tile: [6, 4] },
      { t: T(4, 1.5), tile: [6, 2] }, { t: T(4, 3.5), tile: [4, 4] },
    ],
    cursorOut: T(5),
    // voiceover: the user's recording for this episode (voice/ep2-voice.mp3), cut at its long pause:
    // the greeting opens the film over the empty map, the call to action plays at the end.
    vo: [
      { t: 0.2, file: 'voice/ep2-intro.wav', text: 'Ура! Нас уже шестеро! Встречайте новых жителей Глобтауна!' },
      { t: T(5), file: 'voice/ep2-cta.wav', text: 'Хочешь свой дом? Подписывайся и напиши в комментариях, какой дом тебе построить!' },
    ],
    intro: [0.2, 0.2 + 1.15, 0.2 + 3.05], // "Ура!" / "Нас уже шестеро!" / "Встречайте новых жителей!"
    cap1: T(5) + 0.05, // "Хочешь свой дом?"
    cap2: T(5) + 1.3, // "Подписывайся"
    cap2b: T(5) + 2.35, // "...и напиши в комментах,"
    cap2c: T(5) + 3.63, // "...какой дом построить!"
    menu: [0, 1, 2, 3].map((b) => T(6, b)), // build-menu cards pop in, one per beat
    end: T(7),
  };
  const cursorNotes = ['C6', 'E6', 'G6', 'A6', 'G6', 'C7', 'E6'].map((n, i) => ({ t: ev.cursor[i].t, midi: m(n) }));

  const markers = { cursor: ev.cursor[0].t, end: ev.end };
  ev.houses.filter((h) => !h.existing).forEach((h, i) => {
    markers['house' + (i + 1)] = { t: h.t, sync: 'av' };
    markers['light' + (i + 1)] = { t: h.light, sync: 'av' };
  });
  markers.hello = { t: ev.intro[1], sync: 'v' };
  markers.cap1 = { t: ev.cap1, sync: 'v' };
  markers.cap2 = { t: ev.cap2, sync: 'v' };

  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, DURATION, clock, T, BEAT, S, m, chords, chordAt, musicbox, cursorNotes, N, isRoad, lots, decor, ev, markers };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
