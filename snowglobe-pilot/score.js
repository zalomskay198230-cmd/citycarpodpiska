// THE SCORE — single source of truth for music AND picture.
// Snow-globe city "Снежинск", pilot episode: empty globe -> mittens shake it -> snow settles -> first house.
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
  const DURATION = T(6) + 1.9; // ~17.2s

  const S = {
    intro: [0, T(2)], // the empty globe on the windowsill
    shake: [T(2), T(3)], // mittens shake it, 4 shakes on the beats
    settle: [T(3), T(4)], // snow drifts down
    house: [T(4), T(5)], // the first house pops up, its window lights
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
    [4, 0, 4, 'F'], [5, 0, 2, 'Bb'], [5, 2, 2, 'C'], [6, 0, 4, 'Fmaj9'],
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
    { t: T(6), dur: 2, midi: m('F6') },
  ];

  const ev = {
    handsIn: T(1, 2), // mittens slide in from both sides
    shakes: [0, 1, 2, 3].map((b) => T(2, b)), // one shake on every beat of bar 2
    handsOut: T(3), // mittens leave, snow starts settling
    // the residents: each house pops out of the snow on a beat, its window lights a beat later
    houses: [
      { name: '@__.kismat__', t: T(4), light: T(4, 1), dx: -112 },
      { name: '@cristian___xa', t: T(4, 2), light: T(4, 3), dx: 112 },
    ],
    cap1: T(5), // "Каждый подписчик = новый дом"
    cap2: T(5, 2), // "Следующий дом — твой?"
    end: T(6),
  };
  // the snow falls as a descending music-box glissando: one note per 8th in bar 3
  const settleNotes = ['C7', 'A6', 'F6', 'E6', 'D6', 'C6', 'A5', 'G5'].map((n, i) => ({ t: T(3) + i * BEAT / 2, midi: m(n) }));

  const markers = {
    shake: { t: ev.shakes[0], sync: 'av' },
    house1: { t: ev.houses[0].t, sync: 'av' },
    light1: { t: ev.houses[0].light, sync: 'av' },
    house2: { t: ev.houses[1].t, sync: 'av' },
    light2: { t: ev.houses[1].light, sync: 'av' },
    cap1: { t: ev.cap1, sync: 'av' },
    cap2: { t: ev.cap2, sync: 'av' },
    end: ev.end,
  };

  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, DURATION, clock, T, BEAT, S, m, chords, chordAt, musicbox, settleNotes, ev, markers };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
