import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { flattenMelody, noteNames, parseMelody } from '../src/data/melody.js';
import { songRoutes, standardRoutes } from '../src/data/routes.js';
import { songBySlug, songs } from '../src/data/songs.js';

const SEMI = {
  Do: 0, Re: 2, Mi: 4, Fa: 5, 'Fa#': 6, Sol: 7, La: 9, Sib: 10, Si: 11
};

function transpose(notes, semitones) {
  const names = { 0: 'Do', 2: 'Re', 4: 'Mi', 5: 'Fa', 7: 'Sol', 9: 'La', 11: 'Si' };
  return notes.map((note) => {
    const value = (SEMI[note] + semitones + 120) % 12;
    const name = names[value];
    if (!name) throw new Error(`${note} no cae en una tecla blanca al transportar`);
    return name;
  });
}

test('hay entre 12 y 15 canciones con url, orden y textos propios', () => {
  assert.ok(songs.length >= 12 && songs.length <= 15);
  assert.equal(new Set(songs.map((song) => song.slug)).size, songs.length);
  assert.deepEqual(songs.map((song) => song.order).sort((a, b) => a - b), songs.map((_, index) => index + 1));

  for (const song of songs) {
    assert.match(song.slug, /^[a-z0-9-]+$/);
    assert.ok(song.seoTitle.length <= 60, song.seoTitle);
    assert.ok(song.description.length >= 110 && song.description.length <= 170, `${song.slug}: ${song.description.length}`);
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

test('Arroz con leche, La cucaracha y El patio conservan los intervalos al transportar', () => {
  const arroz = [
    'Do', 'Fa', 'La', 'Fa', 'Fa',
    'Do', 'Fa', 'Fa', 'La', 'Sol',
    'La', 'Sib', 'La', 'Sol', 'Fa',
    'Mi', 'Mi', 'Do', 'Do', 'Re', 'Mi', 'Mi', 'Fa',
    'Do', 'Fa', 'La', 'La', 'Fa',
    'Do', 'Fa', 'La', 'La', 'Sol',
    'La', 'Sib', 'La', 'Sol', 'Fa',
    'Mi', 'Mi', 'Do', 'Do', 'Re', 'Mi', 'Mi', 'Fa'
  ];
  assert.deepEqual(noteNames(songBySlug('arroz-con-leche-xilofono').melody), transpose(arroz, 7));

  const cucaracha = [
    'Do', 'Do', 'Do', 'Fa', 'La',
    'Do', 'Do', 'Do', 'Fa', 'La',
    'Fa', 'Fa', 'Mi', 'Mi', 'Re', 'Re', 'Do',
    'Do', 'Do', 'Do', 'Mi', 'Sol',
    'Do', 'Do', 'Do', 'Mi', 'Sol',
    'Do', 'Re', 'Do', 'Sib', 'La', 'Sol', 'Fa'
  ];
  assert.deepEqual(noteNames(songBySlug('la-cucaracha-xilofono').melody), transpose(cucaracha, 7));

  const patio = [
    'Si', 'Sol', 'Si', 'Sol', 'Re',
    'Re', 'Sol', 'Sol', 'Sol', 'Si', 'Sol', 'Sol',
    'Re', 'Re', 'Mi', 'Fa#', 'Sol',
    'Re', 'Sol', 'La', 'Sol',
    'Si', 'Sol', 'Si', 'Sol', 'Re',
    'Re', 'Sol', 'Sol', 'Sol', 'Si', 'Sol', 'Sol',
    'Re', 'Re', 'Mi', 'Fa#', 'Sol',
    'Re', 'Sol', 'La', 'Sol',
    'Re', 'Sol', 'Sol', 'Sol', 'La', 'Sol',
    'Re', 'Sol', 'Sol', 'Sol', 'Sol', 'La', 'La', 'La', 'Re', 'Mi', 'Fa#', 'Sol',
    'Si', 'Si', 'Sol', 'Si', 'Si', 'Sol',
    'La', 'La', 'Si', 'La', 'Sol', 'Fa#', 'Sol'
  ];
  assert.deepEqual(noteNames(songBySlug('el-patio-de-mi-casa-xilofono').melody), transpose(patio, -2));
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
  assert.match(songBySlug('noche-de-paz-xilofono').adaptation, /dos primeras frases/);
  assert.deepEqual(noteNames(songBySlug('noche-de-paz-xilofono').melody), [
    'Sol', 'La', 'Sol', 'Mi', 'Sol', 'La', 'Sol', 'Mi'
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
