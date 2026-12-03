// THE SONG — a cosy winter lullaby, every sound tied to an event in score.js.
const path = require('path');
const { SR, Bus, reverb, pingpong } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const U = require('./engine/util');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const keys = bus(), pad = bus(), bass = bus(), perc = bus(), fx = bus();
const verb = bus(), dly = bus();

// ---------- pads: soft, slow attack ----------
for (const c of sc.chords) {
  const dur = c.t1 - c.t0;
  for (const n of c.notes) { const { L, R } = I.padNote(n, dur, { cutoff: 900, attack: 0.6, release: 1.6 }); pad.addStereo(L, R, c.t0, 0.08); }
}

// ---------- pizzicato bass on beats 1 and 3 (from bar 2) ----------
clock.eachStep(2, 19, 4, (t, b, s) => {
  if (s % 2) return;
  const c = sc.chordAt(t);
  if (c) bass.addMono(I.pizz(c.bass + 12 + (s === 2 ? 7 : 0)), t, 0.5);
});
bass.addMono(I.pizz(m('F2')), ev.end, 0.5);

// ---------- music box: intro and outro tune ----------
for (const n of sc.musicbox) { const mb = I.musicBox(n.midi); keys.addMono(mb, n.t, 0.2); verb.addMono(mb, n.t, 0.2); dly.addMono(mb, n.t, 0.07); }

// soft brushed shaker groove while the town is being built
clock.eachStep(3, 19, 8, (t, b, s) => { if (s % 2 === 1) perc.addMono(I.shaker(0.6, 40 + s), t, 0.3, 0.3); });
// a soft kick on every beat while the houses fly in: the build has a pulse
clock.eachStep(4, 19, 4, (t) => perc.addMono(I.thud(70, 0.12), t, 0.35));

// ---------- the map grows: a low swell and a sparkle per ring ----------
fx.addMono(I.noiseSweep(1.6, 300, 2500, { q: 0.8, pink: true }), ev.expand, 0.18);
for (let r = 0; r < 3; r++) { const b = I.bell(m2f(m(['C6', 'F6', 'A6'][r])), 0.4, 2, 2); fx.addMono(b, ev.expand + 0.25 + r * 0.38, 0.15); verb.addMono(b, ev.expand + 0.25 + r * 0.38, 0.2); }

// ---------- the chick: a rising whoosh, a fat landing, a little "cheep-cheep" run of bells ----------
const ch = ev.houses.find((h) => h.kind === 'chick');
fx.addMono(I.noiseSweep(0.5, 3000, 500, { q: 1, pink: true }), ch.t - 0.5, 0.15);
fx.addMono(I.thud(100, 0.2), ch.t, 0.7);
for (const [q, n] of [[0, 'C7'], [1, 'E7'], [2, 'G7'], [3, 'C8']]) { const b = I.bell(m2f(m(n)), 0.2, 2, 2); fx.addMono(b, ch.light + q * 0.09, 0.22); verb.addMono(b, ch.light + q * 0.09, 0.15); }
for (const q of [0, 1]) fx.addMono(I.pop(2400 + q * 500), ch.light + 0.45 + q * 0.12, 0.3, q ? 0.3 : -0.3);

// ---------- ordered houses: each landing is a music-box note on the eighth, the window a ting ----------
const custom = ev.houses.filter((h) => h.kind === 'custom');
custom.forEach((h, i) => {
  const pan = (i % 2 ? 0.3 : -0.3);
  fx.addMono(I.thud(120, 0.08), h.t, 0.4);
  fx.addMono(I.pop(1100 + (i % 6) * 120), h.t, 0.28, pan);
  const mb = I.musicBox(sc.houseNotes[i].midi, { decay: 0.6 }); keys.addMono(mb, h.t, 0.2); verb.addMono(mb, h.t, 0.12);
  if (i % 2 === 0) { const tg = I.ting(sc.houseNotes[i].midi + 12, { gap: 0.02 }); fx.addMono(tg, h.light, 0.1, -pan); }
});

// ---------- everyone else: a very fast run of pops, rising and falling with the street ----------
const RUN = ['C6', 'D6', 'F6', 'G6', 'A6', 'C7', 'A6', 'G6', 'F6', 'D6'];
fx.addMono(I.noiseSweep(1.4, 400, 5000, { q: 1, pink: true }), ev.plain0 - 1.4, 0.16);
ev.houses.filter((h) => h.kind === 'plain').forEach((h, i) => {
  fx.addMono(I.pop(900 + (i % 10) * 70), h.t, 0.18, (i % 2 ? 0.35 : -0.35));
  if (i % 2 === 0) { const mb = I.musicBox(m(RUN[(i / 2) % RUN.length]), { decay: 0.35 }); keys.addMono(mb, h.t, 0.1); }
});
fx.addMono(I.thud(80, 0.25), ev.lastPlain + 0.15, 0.55);
for (const [n, g] of [['F6', 0.3], ['A6', 0.25], ['C7', 0.25]]) { const b = I.bell(m2f(m(n)), 0.25, 3, 3); fx.addMono(b, ev.lastPlain + 0.15, g); verb.addMono(b, ev.lastPlain + 0.15, g * 0.8); }

// ---------- call to action: menu-free, a soft rising arpeggio under the captions ----------
ev.menu.forEach((t, i) => { const mb = I.musicBox(m(['C6', 'E6', 'G6', 'C7'][i]), { decay: 0.8 }); keys.addMono(mb, t, 0.12); verb.addMono(mb, t, 0.1); });

// ---------- voiceover ----------
const voice = bus();
const fs = require('fs');
for (const v of ev.vo) { if (!fs.existsSync(path.join(__dirname, v.file))) { console.warn('no voice yet: ' + v.file); continue; } const b = MIX.loadAudio(path.join(__dirname, v.file), { at: v.t, length: DURATION }); for (let i = 0; i < N; i++) { voice.L[i] += b.L[i]; voice.R[i] += b.R[i]; } }
MIX.duck([keys, pad, bass, perc, verb, dly], voice, { depth: 0.6, release: 0.35 });
function m2f(n) { return 440 * Math.pow(2, (n - 69) / 12); }

// ---------- mix ----------
const stems = {
  keys, pad, bass, perc, fx, voice,
  verb: reverb(verb, { room: 0.88, damp: 0.35 }),
  dly: pingpong(dly, BEAT * 0.75, 0.35, 4000),
};
const GAIN = { voice: 1.9, keys: 1.0, pad: 2.4, bass: 0.8, perc: 0.9, fx: 0.9, verb: 1, dly: 1 };
const out = path.join(__dirname, 'out');
const mix = MIX.mixdown(stems, GAIN, { stemDir: process.env.STEMS ? out : null });
MIX.highpass(mix, 30);
MIX.fadeOut(mix, DURATION - 1.4, DURATION);
const M = MIX.master(mix, parseFloat(process.env.DRIVE || '0.8'), undefined, { lufs: process.env.LUFS ? parseFloat(process.env.LUFS) : -13 });
MIX.writeWav(path.join(out, 'music.wav'), mix);
console.log(`wrote out/music.wav (${DURATION.toFixed(2)}s${M.lufs !== undefined ? `, ${M.lufs.toFixed(1)} LUFS at drive ${M.drive.toFixed(2)}` : ''})`);
