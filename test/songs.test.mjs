import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { flattenMelody, noteNames, parseMelody } from '../src/data/melody.js';
import { songRoutes, standardRoutes } from '../src/data/routes.js';
import { songBySlug, songs } from '../src/data/songs.js';

// Semitonos desde el Do grave del xilófono (C5). Do' es el Do agudo, 12 semitonos más arriba.
const SEMI = { Do: 0, Re: 2, Mi: 4, Fa: 5, Sol: 7, La: 9, Si: 11, "Do'": 12 };
const ON_INSTRUMENT = new Set(Object.values(SEMI));

function pitches(slug) {
  return noteNames(songBySlug(slug).melody).map((note) => {
    assert.ok(Object.hasOwn(SEMI, note), note);
    return SEMI[note];
  });
}

function intervals(values) {
  return values.slice(1).map((value, index) => value - values[index]);
}

test('hay entre 12 y 15 canciones con url, orden y textos propios', () => {
  assert.ok(songs.length >= 12 && songs.length <= 15);
  assert.equal(new Set(songs.map((song) => song.slug)).size, songs.length);
  assert.deepEqual(songs.map((song) => song.order).sort((a, b) => a - b), songs.map((_, index) => index + 1));

  for (const song of songs) {
    assert.match(song.slug, /^[a-z0-9-]+$/);
    assert.ok(song.seoTitle.length <= 55, song.seoTitle);
    assert.ok(song.description.length >= 110 && song.description.length <= 150, `${song.slug}: ${song.description.length}`);
    const visible = [song.title, song.h1, song.seoTitle, song.description, song.blurb, song.teaches, song.tip, song.adaptation || "", ...song.how].join("\n");
    assert.equal(/[—–]/.test(visible), false, song.slug);
    assert.equal(song.h1.includes('xilófono') || song.h1.includes('Xilófono'), true);
    assert.ok(song.how.length >= 2);
    assert.ok(song.tip.length > 40);
    assert.ok(song.blurb.length > 20);
    assert.equal(song.related.length >= 3, true);
    assert.ok(song.bpm >= 60 && song.bpm <= 160);
    for (const slug of song.related) {
      assert.notEqual(slug, song.slug);
      assert.ok(songBySlug(slug), slug);
    }
  }

  assert.equal(new Set(songs.map((song) => song.description)).size, songs.length);
  assert.equal(new Set(songs.map((song) => song.seoTitle)).size, songs.length);
});

test('las melodías solo usan la escala de 8 láminas y tienen duraciones reales', () => {
  for (const song of songs) {
    const phrases = parseMelody(song.melody);
    const names = noteNames(song.melody);
    assert.ok(names.length >= 8, song.slug);
    assert.ok(phrases.every((phrase) => phrase.length > 0));
    for (const phrase of phrases) {
      for (const event of phrase) {
        assert.ok(event.d > 0);
        if (event.n) assert.ok(['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si', "Do'"].includes(event.n));
      }
    }
  }
});

test('las rutas nuevas no pisan las páginas que ya existían', () => {
  const routes = standardRoutes();
  assert.equal(new Set(routes).size, routes.length);
  assert.ok(routes.includes('/canciones-para-xilofono/'));
  assert.deepEqual(songRoutes(), songs.map((song) => `/${song.slug}/`).sort((a, b) => {
    return songs.find((song) => `/${song.slug}/` === a).order - songs.find((song) => `/${song.slug}/` === b).order;
  }));
});

test('Estrellita, Cumpleaños, el Himno, María y Martinillo conservan su melodía', () => {
  assert.deepEqual(noteNames(songBySlug('estrellita-xilofono').melody), [
    'Do', 'Do', 'Sol', 'Sol', 'La', 'La', 'Sol',
    'Fa', 'Fa', 'Mi', 'Mi', 'Re', 'Re', 'Do',
    'Sol', 'Sol', 'Fa', 'Fa', 'Mi', 'Mi', 'Re',
    'Sol', 'Sol', 'Fa', 'Fa', 'Mi', 'Mi', 'Re',
    'Do', 'Do', 'Sol', 'Sol', 'La', 'La', 'Sol',
    'Fa', 'Fa', 'Mi', 'Mi', 'Re', 'Re', 'Do'
  ]);
  assert.deepEqual(noteNames(songBySlug('cumpleanos-feliz-xilofono').melody), [
    'Do', 'Do', 'Re', 'Do', 'Fa', 'Mi',
    'Do', 'Do', 'Re', 'Do', 'Sol', 'Fa',
    'Do', 'Do', "Do'", 'La', 'Fa', 'Mi', 'Re',
    'Si', 'Si', 'La', 'Fa', 'Sol', 'Fa'
  ]);
  assert.deepEqual(noteNames(songBySlug('himno-alegria-xilofono').melody), [
    'Mi', 'Mi', 'Fa', 'Sol', 'Sol', 'Fa', 'Mi', 'Re',
    'Do', 'Do', 'Re', 'Mi', 'Mi', 'Re', 'Re',
    'Mi', 'Mi', 'Fa', 'Sol', 'Sol', 'Fa', 'Mi', 'Re',
    'Do', 'Do', 'Re', 'Mi', 'Re', 'Do', 'Do',
    'Re', 'Re', 'Mi', 'Do',
    'Re', 'Mi', 'Fa', 'Mi', 'Do',
    'Re', 'Mi', 'Fa', 'Mi', 'Re',
    'Do', 'Re', 'Sol',
    'Mi', 'Mi', 'Fa', 'Sol', 'Sol', 'Fa', 'Mi', 'Re',
    'Do', 'Do', 'Re', 'Mi', 'Re', 'Do', 'Do'
  ]);
  assert.deepEqual(noteNames(songBySlug('maria-tenia-un-corderito-xilofono').melody), [
    'Mi', 'Re', 'Do', 'Re', 'Mi', 'Mi', 'Mi',
    'Re', 'Re', 'Re', 'Mi', 'Sol', 'Sol',
    'Mi', 'Re', 'Do', 'Re', 'Mi', 'Mi', 'Mi', 'Mi',
    'Re', 'Re', 'Mi', 'Re', 'Do'
  ]);
  assert.deepEqual(noteNames(songBySlug('martinillo-xilofono').melody), [
    'Do', 'Re', 'Mi', 'Do',
    'Do', 'Re', 'Mi', 'Do',
    'Mi', 'Fa', 'Sol',
    'Mi', 'Fa', 'Sol',
    'Sol', 'La', 'Sol', 'Fa', 'Mi', 'Do',
    'Sol', 'La', 'Sol', 'Fa', 'Mi', 'Do',
    'Do', 'Sol', 'Do',
    'Do', 'Sol', 'Do'
  ]);
});

test('cada canción conserva el contorno en semitonos reales, no en clases de altura', () => {
  assert.equal(SEMI["Do'"] - SEMI.Do, 12);

  const exact = {
    'estrellita-xilofono': [
      0, 0, 7, 7, 9, 9, 7, 5, 5, 4, 4, 2, 2, 0,
      7, 7, 5, 5, 4, 4, 2, 7, 7, 5, 5, 4, 4, 2,
      0, 0, 7, 7, 9, 9, 7, 5, 5, 4, 4, 2, 2, 0
    ],
    'los-pollitos-dicen-xilofono': [
      7, 4, 4, 5, 2, 2, 0, 2, 4, 5, 7, 7, 7,
      7, 4, 4, 5, 2, 2, 0, 2, 4, 5, 7, 7, 7
    ],
    'maria-tenia-un-corderito-xilofono': [
      4, 2, 0, 2, 4, 4, 4, 2, 2, 2, 4, 7, 7,
      4, 2, 0, 2, 4, 4, 4, 4, 2, 2, 4, 2, 0
    ],
    'martinillo-xilofono': [
      0, 2, 4, 0, 0, 2, 4, 0, 4, 5, 7, 4, 5, 7,
      7, 9, 7, 5, 4, 0, 7, 9, 7, 5, 4, 0, 0, 7, 0, 0, 7, 0
    ],
    'debajo-de-un-boton-xilofono': [
      0, 2, 4, 5, 7, 7, 7, 9, 11, 12, 9, 7, 7, 7,
      5, 7, 9, 5, 4, 4, 4, 2, 4, 5, 2, 0, 0, 0
    ],
    'cucu-cantaba-la-rana-xilofono': [
      7, 4, 7, 4, 0, 2, 4, 5, 7, 7, 4, 7, 4, 0, 2, 4, 2, 0,
      7, 4, 7, 4, 0, 2, 4, 5, 7, 7, 4, 7, 4, 0, 2, 4, 2, 0
    ],
    'himno-alegria-xilofono': [
      4, 4, 5, 7, 7, 5, 4, 2, 0, 0, 2, 4, 4, 2, 2,
      4, 4, 5, 7, 7, 5, 4, 2, 0, 0, 2, 4, 2, 0, 0,
      2, 2, 4, 0, 2, 4, 5, 4, 0, 2, 4, 5, 4, 2, 0, 2, 7,
      4, 4, 5, 7, 7, 5, 4, 2, 0, 0, 2, 4, 2, 0, 0
    ],
    'rema-tu-barca-xilofono': [
      0, 0, 0, 2, 4, 4, 2, 4, 5, 7, 12, 12, 12, 7, 7, 7,
      4, 4, 4, 0, 0, 0, 7, 5, 4, 2, 0
    ],
    'jingle-bells-xilofono': [
      4, 4, 4, 4, 4, 4, 4, 7, 0, 2, 4,
      5, 5, 5, 5, 5, 4, 4, 4, 4, 2, 2, 4, 2, 7,
      4, 4, 4, 4, 4, 4, 4, 7, 0, 2, 4,
      5, 5, 5, 5, 5, 4, 4, 4, 7, 7, 5, 2, 0
    ],
    'noche-de-paz-xilofono': [
      7, 9, 7, 4, 7, 9, 7, 4,
      12, 12, 11, 12, 12, 7,
      9, 9, 12, 11, 9, 7, 9, 7, 4,
      9, 9, 12, 11, 9, 7, 9, 7, 4,
      12, 7, 4, 7, 5, 2, 0
    ]
  };

  for (const [slug, reference] of Object.entries(exact)) {
    const actual = pitches(slug);
    assert.deepEqual(actual, reference, slug);
    assert.deepEqual(intervals(actual), intervals(reference), slug);
    for (const pitch of actual) assert.ok(ON_INSTRUMENT.has(pitch), slug);
  }

  // Sol–Do de Jingle Bells baja una quinta (Sol5→Do5), no una octava.
  const jingle = pitches('jingle-bells-xilofono');
  assert.equal(jingle[8] - jingle[7], -7);
  // El cucú baja una tercera menor.
  assert.equal(pitches('cucu-cantaba-la-rana-xilofono')[1] - pitches('cucu-cantaba-la-rana-xilofono')[0], -3);
  // Debajo de un botón sigue subiendo hasta el Do agudo.
  const debajo = pitches('debajo-de-un-boton-xilofono');
  assert.deepEqual(debajo.slice(7, 10), [9, 11, 12]);
  // Martinillo cierra Do–Sol–Do con el Sol por encima de la tónica.
  const martinillo = pitches('martinillo-xilofono');
  assert.deepEqual(martinillo.slice(-3), [0, 7, 0]);

  // Arroz con leche en Fa, una octava arriba (Do = C5). Sib = 10.
  const arroz = [
    0, 5, 9, 5, 5,
    0, 5, 5, 9, 7,
    9, 10, 9, 7, 5,
    4, 4, 0, 0, 2, 4, 4, 5,
    0, 5, 9, 9, 5,
    0, 5, 9, 9, 7,
    9, 10, 9, 7, 5,
    4, 4, 0, 0, 2, 4, 4, 5
  ];
  const arrozPlayed = pitches('arroz-con-leche-xilofono');
  assert.deepEqual(arrozPlayed, arroz.map((pitch) => pitch === 10 ? 11 : pitch));
  assert.equal(arrozPlayed[0], 0);
  assert.equal(arrozPlayed[1] - arrozPlayed[0], 5);
  assert.equal(intervals(arroz)[10], 1);
  assert.equal(intervals(arrozPlayed)[10], 2);

  // La cucaracha completa. El cierre real es Do' Re' Do' Sib La Sol Fa (12, 14, 12, 10…).
  const cucaracha = [
    0, 0, 0, 5, 9,
    0, 0, 0, 5, 9,
    5, 5, 4, 4, 2, 2, 0,
    0, 0, 0, 4, 7,
    0, 0, 0, 4, 7,
    12, 14, 12, 10, 9, 7, 5
  ];
  const cucarachaPlayed = pitches('la-cucaracha-xilofono');
  assert.equal(cucarachaPlayed.length, cucaracha.length);
  assert.deepEqual(cucarachaPlayed, cucaracha.map((pitch) => {
    if (pitch === 14) return 12;
    if (pitch === 10) return 11;
    return pitch;
  }));
  assert.equal(cucarachaPlayed[3] - cucarachaPlayed[2], 5);
  assert.deepEqual(cucarachaPlayed.slice(10, 17), [5, 5, 4, 4, 2, 2, 0]);
  assert.deepEqual(cucarachaPlayed.slice(-7), [12, 12, 12, 11, 9, 7, 5]);
  assert.equal(intervals(cucaracha).at(-6), 2);
  assert.equal(intervals(cucarachaPlayed).at(-6), 0);
  assert.equal(intervals(cucaracha).at(-3), -1);
  assert.equal(intervals(cucarachaPlayed).at(-3), -2);

  // El patio de mi casa en Sol (Re5=2 … Do6=12), un tono más grave, sin plegar octavas.
  const patio = [
    11, 7, 11, 7, 2,
    2, 7, 7, 7, 11, 7, 7,
    2, 2, 4, 6, 7,
    2, 7, 9, 7,
    11, 7, 11, 7, 2,
    2, 7, 7, 7, 11, 7, 7,
    2, 2, 4, 6, 7,
    2, 7, 9, 7,
    2, 7, 7, 7, 9, 7,
    2, 7, 7, 7, 7, 9, 9, 9, 2, 4, 6, 7,
    11, 11, 7, 11, 11, 7,
    9, 9, 11, 9, 7, 6, 7,
    11, 11, 12, 11, 9, 7, 9,
    9, 9, 6, 9, 9, 6,
    9, 9, 11, 9, 7, 6, 7
  ];
  const patioPlayed = pitches('el-patio-de-mi-casa-xilofono');
  const patioShifted = patio.map((pitch) => pitch - 2);
  assert.ok(patioShifted.includes(10));
  assert.deepEqual(patioPlayed, patioShifted.map((pitch) => pitch === 10 ? 11 : pitch));
  assert.notDeepEqual(intervals(patioPlayed), intervals(patio));
  for (const pitch of patioPlayed) assert.ok(ON_INSTRUMENT.has(pitch));

  // Cumpleaños feliz: el salto Do–Do' es una octava. Solo el Sib final pasa a Si.
  const cumple = [
    0, 0, 2, 0, 5, 4,
    0, 0, 2, 0, 7, 5,
    0, 0, 12, 9, 5, 4, 2,
    10, 10, 9, 5, 7, 5
  ];
  const cumplePlayed = pitches('cumpleanos-feliz-xilofono');
  assert.deepEqual(cumplePlayed, cumple.map((pitch) => pitch === 10 ? 11 : pitch));
  assert.equal(cumplePlayed[14] - cumplePlayed[13], 12);
  assert.equal(intervals(cumple).at(-4), -1);
  assert.equal(intervals(cumplePlayed).at(-4), -2);

  // Noche de paz: el cierre cabe. La frase con Fa6 (17) y Mi6 (16) no se reescribe.
  const noche = [
    7, 9, 7, 4, 7, 9, 7, 4,
    14, 14, 11, 12, 12, 7,
    9, 9, 12, 11, 9, 7, 9, 7, 4,
    9, 9, 12, 11, 9, 7, 9, 7, 4,
    14, 14, 17, 14, 11, 12, 16, 12,
    12, 7, 4, 7, 5, 2, 0
  ];
  const nochePlayed = pitches('noche-de-paz-xilofono');
  const nocheKept = [
    ...noche.slice(0, 8),
    ...noche.slice(8, 14).map((pitch) => pitch === 14 ? 12 : pitch),
    ...noche.slice(14, 32),
    ...noche.slice(-7)
  ];
  assert.deepEqual(nochePlayed, nocheKept);
  assert.ok(noche.slice(32, 40).includes(17) && noche.slice(32, 40).includes(16));
  assert.equal(nochePlayed.includes(17) || nochePlayed.includes(16), false);
});

test('la portada toca las mismas notas que la página de cada canción', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const data = JSON.parse(html.match(/<script type="application\/json" id="home-songs">([\s\S]*?)<\/script>/)[1]);
  const slugs = ['estrellita-xilofono', 'martinillo-xilofono', 'himno-alegria-xilofono'];
  assert.equal(data.length, slugs.length);
  slugs.forEach((slug, index) => {
    assert.equal(data[index].bpm, songBySlug(slug).bpm);
    assert.deepEqual(data[index].events, flattenMelody(songBySlug(slug).melody));
  });
  assert.match(html, new RegExp(`Hay ${songs.length} melodías`));
  assert.match(html, new RegExp(`Ver las ${songs.length} canciones`));
});

test('las adaptaciones avisan cuando la melodía no entra literal en 8 láminas', () => {
  for (const slug of [
    'cumpleanos-feliz-xilofono',
    'los-pollitos-dicen-xilofono',
    'arroz-con-leche-xilofono',
    'la-cucaracha-xilofono',
    'el-patio-de-mi-casa-xilofono',
    'noche-de-paz-xilofono',
    'cucu-cantaba-la-rana-xilofono'
  ]) {
    assert.equal(typeof songBySlug(slug).adaptation, 'string');
    assert.ok(songBySlug(slug).adaptation.length > 40);
  }
  assert.equal(songBySlug('estrellita-xilofono').adaptation, null);
  assert.match(songBySlug('cumpleanos-feliz-xilofono').adaptation, /Si bemol/);
  assert.match(songBySlug('arroz-con-leche-xilofono').adaptation, /No es un transporte a Do mayor/);
  assert.match(songBySlug('arroz-con-leche-xilofono').adaptation, /medio tono/);
  assert.doesNotMatch(songBySlug('arroz-con-leche-xilofono').adaptation, /quinta/);
  assert.match(songBySlug('la-cucaracha-xilofono').adaptation, /sube una cuarta/);
  assert.match(songBySlug('la-cucaracha-xilofono').adaptation, /Si bemol/);
  assert.match(songBySlug('la-cucaracha-xilofono').adaptation, /Re por encima/);
  assert.doesNotMatch(songBySlug('la-cucaracha-xilofono').adaptation, /quinta|no está/);
  assert.match(songBySlug('el-patio-de-mi-casa-xilofono').adaptation, /Si bemol/);
  assert.match(songBySlug('el-patio-de-mi-casa-xilofono').adaptation, /abecedario/);
  assert.match(songBySlug('noche-de-paz-xilofono').adaptation, /cierre está completo/);
  assert.match(songBySlug('noche-de-paz-xilofono').adaptation, /Fa y un Mi/);
  assert.deepEqual(noteNames(songBySlug('noche-de-paz-xilofono').melody).slice(0, 8), [
    'Sol', 'La', 'Sol', 'Mi', 'Sol', 'La', 'Sol', 'Mi'
  ]);
  assert.deepEqual(noteNames(songBySlug('noche-de-paz-xilofono').melody).slice(-7), [
    "Do'", 'Sol', 'Mi', 'Sol', 'Fa', 'Re', 'Do'
  ]);
  assert.deepEqual(noteNames(songBySlug('debajo-de-un-boton-xilofono').melody), [
    'Do', 'Re', 'Mi', 'Fa', 'Sol', 'Sol', 'Sol',
    'La', 'Si', "Do'", 'La', 'Sol', 'Sol', 'Sol',
    'Fa', 'Sol', 'La', 'Fa', 'Mi', 'Mi', 'Mi',
    'Re', 'Mi', 'Fa', 'Re', 'Do', 'Do', 'Do'
  ]);
  assert.deepEqual(noteNames(songBySlug('jingle-bells-xilofono').melody).slice(0, 12), [
    'Mi', 'Mi', 'Mi', 'Mi', 'Mi', 'Mi', 'Mi', 'Sol', 'Do', 'Re', 'Mi', 'Fa'
  ]);
});
