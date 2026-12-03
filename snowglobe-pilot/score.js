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
  const DURATION = T(7) + 1.7; // ~17.2s

  const S = {
    intro: [0, T(2)], // the empty island map
    build1: [T(2), T(3)], // the build cursor walks to the first lot
    house1: [T(3), T(4)], // first house drops, cursor walks on
    house2: [T(4), T(5)], // second house drops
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
  const lots = [[2, 2], [5, 2], [1, 2], [4, 2], [2, 4], [4, 4]];
  const ev = {
    // the build cursor hops one tile per beat (each hop = a music-box note)
    cursor: [
      { t: T(2, 0), tile: [5, 3] }, { t: T(2, 1), tile: [4, 3] }, { t: T(2, 2), tile: [3, 3] }, { t: T(2, 3), tile: [2, 2] },
      { t: T(3, 2), tile: [4, 3] }, { t: T(3, 3), tile: [5, 2] },
      { t: T(4, 2), tile: [4, 4] }, { t: T(4, 3), tile: [2, 4] },
    ],
    cursorOut: T(5),
    // the residents: each house drops onto its lot on a downbeat, its window lights a beat later
    houses: [
      { name: '@__.kismat__', t: T(3), light: T(3, 1), lot: [2, 2], style: 'cottage' },
      { name: '@cristian___xa', t: T(4), light: T(4, 1), lot: [5, 2], style: 'blue' },
    ],
    // voiceover: the user's own recording (voice/user-voice.mp3), cut into two lines at its pauses.
    // Line 2 starts right after line 1 so the longer read still ends before the fade.
    vo: [
      { t: T(5), file: 'voice/user-l1.wav', text: 'Хочешь свой дом?' },
      { t: T(5) + 1.15, file: 'voice/user-l2.wav', text: 'Подписывайся, и напиши в комментариях, какой дом тебе построить!' },
    ],
    cap1: T(5), // "Хочешь свой дом?"
    cap2: T(5) + 1.15 + 0.05, // "Подписывайся" (phrase starts 0.05s into line 2)
    cap2b: T(5) + 1.15 + 1.23, // "...и напиши в комментах,"
    cap2c: T(5) + 1.15 + 2.78, // "...какой дом построить!"
    menu: [0, 1, 2, 3].map((b) => T(6, b)), // build-menu cards pop in, one per beat
    end: T(7),
  };
  const cursorNotes = ['C6', 'D6', 'E6', 'G6', 'E6', 'A6', 'F6', 'G6'].map((n, i) => ({ t: ev.cursor[i].t, midi: m(n) }));

  const markers = {
    cursor: ev.cursor[0].t, // a name only: the cursor glides in, there is no single hit
    house1: { t: ev.houses[0].t, sync: 'av' },
    light1: { t: ev.houses[0].light, sync: 'av' },
    house2: { t: ev.houses[1].t, sync: 'av' },
    light2: { t: ev.houses[1].light, sync: 'av' },
    cap1: { t: ev.cap1, sync: 'v' }, // a spoken word, not a hit: subtitles lead the soft first consonant
    cap2: { t: ev.cap2, sync: 'v' },
    end: ev.end,
  };

  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, DURATION, clock, T, BEAT, S, m, chords, chordAt, musicbox, cursorNotes, lots, ev, markers };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
