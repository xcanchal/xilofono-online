import { localizedRoutePairs } from '../../localized-routes.js';
import type { Locale } from './locales';

export type SeoPageId =
  | 'easy-songs'
  | 'twinkle'
  | 'happy-birthday'
  | 'ode-to-joy'
  | 'los-pollitos'
  | 'kids'
  | 'notes';

type SongId =
  | 'twinkle'
  | 'frere-jacques'
  | 'ode-to-joy'
  | 'mary-lamb'
  | 'los-pollitos'
  | 'jingle-bells'
  | 'london-bridge'
  | 'row-your-boat'
  | 'saints'
  | 'happy-birthday';

export interface NoteRow {
  notes: Array<number | null>;
  repeat?: number;
}

interface RelatedPage {
  pageId: SeoPageId;
  title: string;
  description: string;
}

interface ContentSection {
  title: string;
  paragraphs: string[];
  links?: RelatedPage[];
}

interface SongSummary {
  songId: SongId;
  title: string;
  description: string;
}

interface SeoPageContent {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  h1: string;
  introduction: string;
  teaches: string;
  collection?: {
    guides: RelatedPage[];
    songs: SongSummary[];
  };
  songGuide?: {
    songId: SongId;
    title: string;
    introduction: string;
  };
  sections: ContentSection[];
  download?: boolean;
}

export interface LocalizedSeoPage extends SeoPageContent {
  id: SeoPageId;
  locale: Locale;
  path: string;
  alternatePaths: Record<Locale, string>;
}

export const songRows: Record<SongId, NoteRow[]> = {
  twinkle: [
    { notes: [1, 1, 5, 5, 6, 6, 5] },
    { notes: [4, 4, 3, 3, 2, 2, 1] },
    { notes: [5, 5, 4, 4, 3, 3, 2], repeat: 2 },
    { notes: [1, 1, 5, 5, 6, 6, 5] },
    { notes: [4, 4, 3, 3, 2, 2, 1] },
  ],
  'frere-jacques': [
    { notes: [1, 2, 3, 1], repeat: 2 },
    { notes: [3, 4, 5], repeat: 2 },
    { notes: [5, 6, 5, 4, 3, 1], repeat: 2 },
    { notes: [1, 5, 1], repeat: 2 },
  ],
  'ode-to-joy': [
    { notes: [3, 3, 4, 5, 5, 4, 3, 2] },
    { notes: [1, 1, 2, 3, 3, 2, 2] },
    { notes: [3, 3, 4, 5, 5, 4, 3, 2] },
    { notes: [1, 1, 2, 3, 2, 1, 1] },
  ],
  'mary-lamb': [
    { notes: [3, 2, 1, 2, 3, 3, 3] },
    { notes: [2, 2, 2, null, 3, 5, 5] },
    { notes: [3, 2, 1, 2, 3, 3, 3, 3] },
    { notes: [2, 2, 3, 2, 1] },
  ],
  'los-pollitos': [
    { notes: [5, 3, 3, null, 4, 2, 2] },
    { notes: [1, 2, 3, 4, 5, 5, 5], repeat: 2 },
  ],
  'jingle-bells': [
    { notes: [3, 3, 3], repeat: 2 },
    { notes: [3, 5, 1, 2, 3] },
    { notes: [4, 4, 4, 4, 4, 3, 3, 3] },
    { notes: [5, 5, 4, 2, 1] },
  ],
  'london-bridge': [
    { notes: [5, 6, 5, 4, 3, 4, 5] },
    { notes: [2, 3, 4, null, 3, 4, 5] },
    { notes: [5, 6, 5, 4, 3, 4, 5] },
    { notes: [2, 5, 3, 1] },
  ],
  'row-your-boat': [
    { notes: [1, 1, 1, 2, 3] },
    { notes: [3, 2, 3, 4, 5] },
    { notes: [8, 8, 8, null, 5, 5, 5] },
    { notes: [3, 3, 3, null, 1, 1, 1] },
    { notes: [5, 4, 3, 2, 1] },
  ],
  saints: [
    { notes: [1, 3, 4, 5], repeat: 2 },
    { notes: [1, 3, 4, 5, 3, 1, 3, 2] },
    { notes: [3, 3, 2, 1, 1, 3, 5, 5, 4] },
    { notes: [3, 4, 5, 3, 1, 2, 1] },
  ],
  'happy-birthday': [
    { notes: [1, 1, 2, 1, 4, 3] },
    { notes: [1, 1, 2, 1, 5, 4] },
    { notes: [1, 1, 8, 6, 4, 3, 2] },
    { notes: [7, 7, 6, 4, 5, 4] },
  ],
};

const related: Record<Locale, Record<'twinkle' | 'happy-birthday' | 'ode-to-joy' | 'los-pollitos', RelatedPage>> = {
  es: {
    twinkle: {
      pageId: 'twinkle',
      title: 'Estrellita, ¿dónde estás?',
      description: 'Una melodía repetitiva con notas de colores para principiantes.',
    },
    'happy-birthday': {
      pageId: 'happy-birthday',
      title: 'Cumpleaños feliz',
      description: 'Una adaptación para xilófono de ocho notas en Do mayor.',
    },
    'ode-to-joy': {
      pageId: 'ode-to-joy',
      title: 'Himno de la Alegría',
      description: 'Una melodía conocida que se mueve entre notas vecinas.',
    },
    'los-pollitos': {
      pageId: 'los-pollitos',
      title: 'Los Pollitos Dicen',
      description: 'Una canción infantil corta para casa o clase.',
    },
  },
  en: {
    twinkle: {
      pageId: 'twinkle',
      title: 'Twinkle, Twinkle, Little Star',
      description: 'A repeating melody with colored notes for beginners.',
    },
    'happy-birthday': {
      pageId: 'happy-birthday',
      title: 'Happy Birthday',
      description: 'An eight-note adaptation in C major.',
    },
    'ode-to-joy': {
      pageId: 'ode-to-joy',
      title: 'Ode to Joy',
      description: 'A familiar tune that mostly moves between neighboring notes.',
    },
    'los-pollitos': {
      pageId: 'los-pollitos',
      title: 'Los Pollitos Dicen',
      description: 'A short Spanish children’s song for home or class.',
    },
  },
};

const allGuides = (locale: Locale) => Object.values(related[locale]);
const otherGuides = (locale: Locale, pageId: SeoPageId) =>
  allGuides(locale).filter((link) => link.pageId !== pageId);

const collectionSongs: Record<Locale, SongSummary[]> = {
  es: [
    {
      songId: 'twinkle',
      title: 'Estrellita, ¿dónde estás?',
      description: 'La melodía perfecta para empezar: frases cortas, ritmo regular y solo seis notas distintas.',
    },
    {
      songId: 'frere-jacques',
      title: 'Martinillo (Frère Jacques)',
      description: 'Cada frase se repite dos veces, así que cuatro patrones cortos forman la canción completa.',
    },
    {
      songId: 'ode-to-joy',
      title: 'Himno de la Alegría',
      description: 'El tema de Beethoven se mueve casi siempre por notas vecinas.',
    },
    {
      songId: 'mary-lamb',
      title: 'María tenía un corderito',
      description: 'Un clásico infantil con una entrada de tres notas fácil de reconocer y repetir.',
    },
    {
      songId: 'los-pollitos',
      title: 'Los pollitos dicen',
      description: 'Una canción infantil tradicional formada por dos frases cortas.',
    },
    {
      songId: 'jingle-bells',
      title: 'Navidad, Navidad (Jingle Bells)',
      description: 'Empieza con los Mi repetidos y añade después la frase final.',
    },
    {
      songId: 'london-bridge',
      title: 'El puente de Londres',
      description: 'Una melodía tradicional que baja y sube por la escala de forma natural.',
    },
    {
      songId: 'row-your-boat',
      title: 'Rema tu barca (Row Your Boat)',
      description: 'Sube hasta el Do agudo y ayuda a practicar la octava completa.',
    },
    {
      songId: 'saints',
      title: 'La marcha de los santos',
      description: 'Una melodía alegre que introduce algunos saltos más amplios.',
    },
    {
      songId: 'happy-birthday',
      title: 'Cumpleaños feliz',
      description: 'La canción de celebración adaptada a un xilófono de ocho láminas.',
    },
  ],
  en: [
    {
      songId: 'twinkle',
      title: 'Twinkle, Twinkle, Little Star',
      description: 'Short phrases, a steady rhythm and only six different notes make this an ideal first song.',
    },
    {
      songId: 'frere-jacques',
      title: 'Frère Jacques',
      description: 'Four small patterns that repeat, making the melody easy to learn by ear.',
    },
    {
      songId: 'ode-to-joy',
      title: 'Ode to Joy',
      description: 'A recognizable melody built mostly from neighboring notes.',
    },
    {
      songId: 'mary-lamb',
      title: 'Mary Had a Little Lamb',
      description: 'A gentle three-note opening that is easy to recognize and repeat.',
    },
    {
      songId: 'los-pollitos',
      title: 'Los Pollitos Dicen',
      description: 'A traditional Spanish children’s song made from two short phrases.',
    },
    {
      songId: 'jingle-bells',
      title: 'Jingle Bells',
      description: 'Start with the repeated E notes, then add the longer closing phrase.',
    },
    {
      songId: 'london-bridge',
      title: 'London Bridge Is Falling Down',
      description: 'A clear descending pattern with one small leap near the end.',
    },
    {
      songId: 'row-your-boat',
      title: 'Row, Row, Row Your Boat',
      description: 'A familiar melody that reaches the high C bar.',
    },
    {
      songId: 'saints',
      title: 'When the Saints Go Marching In',
      description: 'A lively tune that introduces a few wider jumps.',
    },
    {
      songId: 'happy-birthday',
      title: 'Happy Birthday',
      description: 'An eight-bar version of the celebration song, including high C.',
    },
  ],
};

const content: Record<Locale, Record<SeoPageId, SeoPageContent>> = {
  es: {
    'easy-songs': {
      title: 'Canciones Fáciles para Xilófono con Notas de Colores (+ PDF Gratis)',
      description:
        '10 canciones fáciles para tocar en el xilófono con notas de colores: Estrellita, Cumpleaños feliz, Himno de la Alegría, Los pollitos dicen y más. Con PDF gratis para imprimir.',
      h1: 'Canciones fáciles para xilófono con notas de colores',
      introduction:
        'Diez melodías populares escritas nota a nota, con los mismos colores que las láminas de un xilófono infantil de 8 notas (escala de Do mayor). Sigue los colores de izquierda a derecha, línea por línea, y practícalas gratis en el <a href="/">xilófono online</a>.',
      teaches: 'Tocar diez canciones para principiantes en un xilófono de ocho notas',
      download: true,
      collection: {
        guides: allGuides('es'),
        songs: collectionSongs.es,
      },
      sections: [
        {
          title: 'Cómo practicar estas canciones',
          paragraphs: [
            'Toca cada línea despacio hasta que salga sin errores y solo entonces sube la velocidad. Ayuda mucho cantar el nombre de las notas mientras las tocas: refuerza el oído y la memoria de la melodía.',
            'Si todavía no tienes un instrumento en casa, puedes tocar todas estas canciones en el <a href="/">xilófono virtual gratuito</a>, que usa los mismos colores y notas.',
          ],
        },
      ],
    },
    twinkle: {
      title: 'Estrellita en Xilófono: Notas Fáciles con Colores',
      description:
        'Aprende Estrellita en xilófono con notas de colores: Do Do Sol Sol La La Sol. Guía fácil para xilófono infantil de 8 notas y práctica online.',
      h1: 'Estrellita en xilófono: notas fáciles con colores',
      introduction:
        'Esta versión de Estrellita está adaptada a un xilófono infantil de 8 notas en Do mayor. Usa las láminas Do, Re, Mi, Fa, Sol y La, sin sostenidos ni bemoles.',
      teaches: 'Tocar Estrellita en el xilófono',
      songGuide: {
        songId: 'twinkle',
        title: 'Notas de Estrellita para xilófono',
        introduction:
          'Toca cada fila de izquierda a derecha. La tercera fila se repite dos veces antes de continuar con el final.',
      },
      sections: [
        {
          title: 'Cómo practicarla',
          paragraphs: [
            'Empieza solo con las dos primeras filas. Cuando salgan seguidas, añade la frase central de Sol Sol Fa Fa Mi Mi Re. Es la que más se repite, así que conviene memorizarla pronto.',
            'Di el nombre de cada nota en voz alta mientras tocas. La primera frase ayuda a practicar los saltos entre Do, Sol y La.',
          ],
        },
        { title: 'Más canciones parecidas', paragraphs: [], links: otherGuides('es', 'twinkle') },
      ],
    },
    'happy-birthday': {
      title: 'Cumpleaños Feliz en Xilófono: Notas con Colores',
      description:
        'Notas de Cumpleaños feliz para xilófono de 8 láminas: Do Do Re Do Fa Mi. Adaptación fácil con colores para practicar online o imprimir.',
      h1: 'Cumpleaños feliz en xilófono: notas con colores',
      introduction:
        'Una adaptación sencilla de Cumpleaños feliz para xilófono diatónico de 8 láminas. Está pensada para instrumentos escolares en Do mayor y para practicar directamente en el navegador.',
      teaches: 'Tocar Cumpleaños feliz en un xilófono de ocho notas',
      songGuide: {
        songId: 'happy-birthday',
        title: 'Notas de Cumpleaños feliz para xilófono',
        introduction:
          'Toca las cuatro frases en orden. En esta versión la última línea usa Si natural para que se pueda tocar sin láminas cromáticas.',
      },
      sections: [
        {
          title: 'Consejos para que suene reconocible',
          paragraphs: [
            'La clave está en separar bien las frases. Haz una pequeña pausa después de Mi, otra después de Fa y otra después de Re.',
            'Antes de tocar la canción completa, practica el salto de Do a Do agudo en la tercera línea.',
          ],
        },
        { title: 'Más canciones para celebraciones y clase', paragraphs: [], links: otherGuides('es', 'happy-birthday') },
      ],
    },
    'ode-to-joy': {
      title: 'Himno de la Alegría en Xilófono: Notas Fáciles',
      description:
        'Aprende el Himno de la Alegría en xilófono con notas de colores. Versión fácil para 8 láminas: Mi Mi Fa Sol, Sol Fa Mi Re.',
      h1: 'Himno de la Alegría en xilófono: notas fáciles',
      introduction:
        'El tema principal del Himno de la Alegría funciona muy bien en xilófono porque se mueve casi siempre por notas vecinas. Es una buena canción para practicar Mi, Fa, Sol, Re y Do.',
      teaches: 'Tocar el Himno de la Alegría en el xilófono',
      songGuide: {
        songId: 'ode-to-joy',
        title: 'Notas del Himno de la Alegría para xilófono',
        introduction:
          'Lee las notas por filas. Mantén un pulso regular y evita correr en las repeticiones de Mi Mi y Sol Sol.',
      },
      sections: [
        {
          title: 'Por qué es buena para principiantes',
          paragraphs: [
            'La melodía casi no salta: normalmente sube o baja a la lámina de al lado. Eso ayuda a tocar mirando menos las manos y escuchando más.',
            'Toca primero Mi Mi Fa Sol y responde con Sol Fa Mi Re. Cuando esas dos ideas salgan limpias, el resto será mucho más fácil.',
          ],
        },
        { title: 'Más guías con notas', paragraphs: [], links: otherGuides('es', 'ode-to-joy') },
      ],
    },
    'los-pollitos': {
      title: 'Los Pollitos Dicen en Xilófono: Notas de Colores',
      description:
        'Notas de Los pollitos dicen para xilófono infantil: Sol Mi Mi, Fa Re Re, Do Re Mi Fa Sol Sol Sol. Guía fácil con colores.',
      h1: 'Los Pollitos Dicen en xilófono: notas de colores',
      introduction:
        'Una canción infantil corta, reconocible y fácil de llevar al xilófono. Esta versión usa cinco notas: Do, Re, Mi, Fa y Sol.',
      teaches: 'Tocar Los Pollitos Dicen en el xilófono',
      songGuide: {
        songId: 'los-pollitos',
        title: 'Notas de Los Pollitos Dicen para xilófono',
        introduction:
          'La segunda fila se repite dos veces. Puedes hacer una pequeña pausa donde aparece el espacio para que la melodía respire.',
      },
      sections: [
        {
          title: 'Idea para practicar con niños',
          paragraphs: [
            'Primero toca solo Sol Mi Mi y pide al niño que repita. Después añade Fa Re Re. El formato de eco funciona bien con estas ideas tan cortas.',
            'Cuando ya salga la melodía, prueba a tocarla más despacio y más rápido, manteniendo las repeticiones de Sol con el mismo pulso.',
          ],
        },
        { title: 'Más canciones infantiles', paragraphs: [], links: otherGuides('es', 'los-pollitos') },
      ],
    },
    kids: {
      title: 'Xilófono Virtual para Niños Gratis',
      description:
        'Xilófono virtual para niños: toca notas de colores online, aprende Do Re Mi y practica canciones fáciles desde móvil, tablet u ordenador.',
      h1: 'Xilófono virtual para niños gratis',
      introduction:
        'Un xilófono virtual ayuda a los niños a relacionar color, sonido y nombre de nota sin instalar nada. Se puede tocar con el dedo en una tablet, con el ratón o con el teclado del ordenador.',
      teaches: 'Primeros pasos con un xilófono virtual para niños',
      sections: [
        {
          title: 'Qué pueden aprender',
          paragraphs: [
            '<strong>Notas:</strong> el instrumento usa la escala de Do mayor: Do, Re, Mi, Fa, Sol, La, Si y Do agudo.',
            '<strong>Dirección del sonido:</strong> las láminas largas suenan más graves y las pequeñas más agudas.',
            '<strong>Memoria musical:</strong> las canciones con colores permiten seguir patrones cortos y repetirlos hasta memorizarlos.',
          ],
        },
        {
          title: 'Actividades rápidas para casa o clase',
          paragraphs: [
            'Empieza con una dinámica de eco: una persona toca dos notas y el niño las repite. Después aumenta a tres o cuatro notas.',
            'Otra actividad útil es subir y bajar la escala: Do Re Mi Fa Sol La Si Do, y luego Do Si La Sol Fa Mi Re Do.',
          ],
        },
        { title: 'Canciones recomendadas', paragraphs: [], links: allGuides('es').slice(0, 3) },
      ],
    },
    notes: {
      title: 'Xilófono Online con Notas Do Re Mi',
      description:
        'Xilófono online con notas Do Re Mi y C D E. Aprende qué nota corresponde a cada lámina de color y practica canciones fáciles gratis.',
      h1: 'Xilófono online con notas Do Re Mi',
      introduction:
        'El xilófono online usa una octava completa de Do mayor. Puedes ver las notas en solfeo, como Do Re Mi, o en notación anglosajona, como C D E.',
      teaches: 'Las notas de un xilófono online de ocho láminas',
      sections: [
        {
          title: 'Notas del xilófono online',
          paragraphs: [
            'De izquierda a derecha, las láminas van de grave a agudo: <strong>Do (C5), Re (D5), Mi (E5), Fa (F5), Sol (G5), La (A5), Si (B5) y Do agudo (C6)</strong>.',
            'Cada nota mantiene el mismo color en todo el sitio para que puedas pasar directamente de una canción al instrumento virtual.',
          ],
        },
        {
          title: 'Cómo usar las notas para tocar canciones',
          paragraphs: [
            'Si una canción dice Do Do Sol Sol La La Sol, toca dos veces Do, dos veces Sol, dos veces La y vuelve a Sol. No hace falta leer pentagrama para empezar.',
            'Puedes cambiar a la notación C D E desde el instrumento si sigues materiales en inglés o quieres relacionar el xilófono con un piano o teclado.',
          ],
        },
        { title: 'Practica con canciones sencillas', paragraphs: [], links: allGuides('es').slice(0, 3) },
      ],
    },
  },
  en: {
    'easy-songs': {
      title: '10 Easy Xylophone Songs with Letter Notes',
      description:
        'Learn 10 easy xylophone songs with C D E letter notes and colored bars, including Twinkle Twinkle, Happy Birthday, Ode to Joy and Jingle Bells.',
      h1: 'Easy xylophone songs with letter notes',
      introduction:
        'These ten familiar melodies are written note by note for an eight-bar xylophone in C major. Follow the colored C–D–E notes from left to right, one row at a time, then practise them on the <a href="/en/">online xylophone</a>.',
      teaches: 'Playing ten beginner songs on an eight-note xylophone',
      collection: {
        guides: allGuides('en'),
        songs: collectionSongs.en,
      },
      sections: [
        {
          title: 'How to practise these songs',
          paragraphs: [
            'Begin with one row at a time. Say the letter names aloud, play them slowly, and repeat the row until your hands remember the movement.',
            'A steady pulse matters more than speed. If a jump feels difficult, isolate the two notes before returning to the whole phrase.',
          ],
        },
      ],
    },
    twinkle: {
      title: 'Twinkle Twinkle Little Star on Xylophone: Easy Notes',
      description:
        'Play Twinkle Twinkle Little Star on xylophone with colored C D E notes. A simple guide for an eight-note children’s xylophone, with online practice.',
      h1: 'Twinkle, Twinkle, Little Star on xylophone',
      introduction:
        'Twinkle, Twinkle, Little Star is an excellent first xylophone song: it has short phrases, a regular rhythm and a pattern that repeats.',
      teaches: 'Playing Twinkle Twinkle Little Star on xylophone',
      songGuide: {
        songId: 'twinkle',
        title: 'Twinkle Twinkle Little Star xylophone notes',
        introduction:
          'Play each row from left to right. The third row is repeated twice before returning to the opening melody.',
      },
      sections: [
        {
          title: 'How to practise the melody',
          paragraphs: [
            'Start with C C G G A A G. Practise the jump from C to G slowly before adding the repeated notes.',
            'Keep an even pulse and let the last note of each row ring slightly longer. Use the play button to hear the complete sequence.',
          ],
        },
        { title: 'More easy songs', paragraphs: [], links: otherGuides('en', 'twinkle') },
      ],
    },
    'happy-birthday': {
      title: 'Happy Birthday on Xylophone: Easy Letter Notes',
      description:
        'Play Happy Birthday on an eight-note xylophone with colored C D E letter notes. Follow the four easy lines and practise the melody online.',
      h1: 'Happy Birthday on xylophone with letter notes',
      introduction:
        'This C-major adaptation fits an eight-bar xylophone and keeps the familiar shape of Happy Birthday, including the high C in the third line.',
      teaches: 'Playing Happy Birthday on an eight-note xylophone',
      songGuide: {
        songId: 'happy-birthday',
        title: 'Happy Birthday xylophone notes',
        introduction:
          'Play the four rows in order. Give the first C in each opening pair a shorter beat so the phrase sounds natural.',
      },
      sections: [
        {
          title: 'Tips for a recognizable melody',
          paragraphs: [
            'Play the first C quickly and let the second lead into D. In the third row, move confidently to high C before stepping down.',
            'Practise each row separately, then join the first two rows before adding the higher notes.',
          ],
        },
        { title: 'More xylophone songs', paragraphs: [], links: otherGuides('en', 'happy-birthday') },
      ],
    },
    'ode-to-joy': {
      title: 'Ode to Joy on Xylophone: Easy Letter Notes',
      description:
        'Learn Ode to Joy on xylophone with colored C D E letter notes. This easy eight-bar version begins E E F G, G F E D.',
      h1: 'Ode to Joy on xylophone: easy notes',
      introduction:
        'Ode to Joy is a good beginner melody because most notes move one step at a time and the opening phrase returns with a small change at the end.',
      teaches: 'Playing Ode to Joy on xylophone',
      songGuide: {
        songId: 'ode-to-joy',
        title: 'Ode to Joy xylophone notes',
        introduction:
          'Follow the four rows from left to right. Keep the repeated E and G notes even and avoid rushing the descending phrases.',
      },
      sections: [
        {
          title: 'Why this song works for beginners',
          paragraphs: [
            'The melody stays within five neighboring notes, from C to G, so your hand can remain near the center of the xylophone.',
            'Learn the first two rows, notice how the opening returns in row three, then focus on the different ending in row four.',
          ],
        },
        { title: 'More guides with letter notes', paragraphs: [], links: otherGuides('en', 'ode-to-joy') },
      ],
    },
    'los-pollitos': {
      title: 'Los Pollitos Dicen on Xylophone: Letter Notes',
      description:
        'Play Los Pollitos Dicen on xylophone with colored letter notes: G E E, F D D, C D E F G G G. An easy guide for children and beginners.',
      h1: 'Los Pollitos Dicen on xylophone',
      introduction:
        'Los Pollitos Dicen is a traditional Spanish children’s song built from two short phrases, making it useful for echo games at home or in class.',
      teaches: 'Playing Los Pollitos Dicen on xylophone',
      songGuide: {
        songId: 'los-pollitos',
        title: 'Los Pollitos Dicen xylophone notes',
        introduction:
          'Pause briefly at the space in the first row. Repeat the second row twice to complete the melody.',
      },
      sections: [
        {
          title: 'A simple activity for children',
          paragraphs: [
            'Play only G E E and ask the child to copy it. Then add F D D. This call-and-response approach works well with compact musical ideas.',
            'Once the melody is comfortable, try it at different speeds while keeping the three repeated G notes steady.',
          ],
        },
        { title: 'More children’s songs', paragraphs: [], links: otherGuides('en', 'los-pollitos') },
      ],
    },
    kids: {
      title: 'Free Virtual Xylophone for Kids',
      description:
        'A free virtual xylophone for kids with colorful C D E notes, touch controls and easy songs. Use it on a phone, tablet, computer or classroom display.',
      h1: 'Free virtual xylophone for kids',
      introduction:
        'A virtual xylophone helps children connect colors, sounds and note names without installing an app. They can tap the bars on a tablet, click with a mouse or use a computer keyboard.',
      teaches: 'First steps with a virtual xylophone for children',
      sections: [
        {
          title: 'What children can learn',
          paragraphs: [
            '<strong>Notes:</strong> the instrument uses a C-major scale: C, D, E, F, G, A, B and high C.',
            '<strong>Pitch direction:</strong> longer bars sound lower and shorter bars sound higher.',
            '<strong>Musical memory:</strong> colored songs let children follow short patterns and repeat them.',
          ],
        },
        {
          title: 'Quick activities for home or class',
          paragraphs: [
            'Start with an echo game: one person plays two notes and the child copies them. Increase to three or four notes only when the shorter version is secure.',
            'Play the scale up and down: C D E F G A B C, then C B A G F E D C. This teaches the order of the bars.',
          ],
        },
        { title: 'Recommended songs', paragraphs: [], links: allGuides('en').slice(0, 3) },
      ],
    },
    notes: {
      title: 'Online Xylophone with Notes C D E',
      description:
        'Use an online xylophone with notes C D E. Learn the letter, solfège name and pitch of every colored bar, then practise easy songs for free.',
      h1: 'Online xylophone with notes C D E',
      introduction:
        'The online xylophone uses one complete C-major octave. Show the bars as letter notes—C, D, E—or switch to solfège names such as Do, Re and Mi.',
      teaches: 'The notes on an eight-bar online xylophone',
      sections: [
        {
          title: 'Notes on the online xylophone',
          paragraphs: [
            'From left to right, the bars move from low to high: <strong>C5, D5, E5, F5, G5, A5, B5 and C6</strong>. In solfège, they are Do, Re, Mi, Fa, Sol, La, Si and high Do.',
            'Each note keeps the same color throughout the site, so a colored song pattern can be matched directly to the virtual instrument.',
          ],
        },
        {
          title: 'How to use note names to play songs',
          paragraphs: [
            'If a song begins C C G G A A G, play C twice, G twice, A twice and return to G. You do not need to read staff notation to start.',
            'Solfège is useful for singing, while letter notes connect the xylophone to a piano, keyboard or English-language music book.',
          ],
        },
        { title: 'Practise with easy songs', paragraphs: [], links: allGuides('en').slice(0, 3) },
      ],
    },
  },
};

function routePair(id: SeoPageId) {
  const pair = localizedRoutePairs.find((candidate) => candidate.id === id);
  if (!pair) throw new Error(`Missing localized route pair for "${id}"`);
  return pair;
}

export function getLocalizedPath(id: SeoPageId, locale: Locale) {
  return routePair(id)[locale];
}

export function getLocalizedSeoPages(locale: Locale): LocalizedSeoPage[] {
  return Object.entries(content[locale]).map(([id, page]) => {
    const pageId = id as SeoPageId;
    const pair = routePair(pageId);

    return {
      ...page,
      id: pageId,
      locale,
      path: pair[locale],
      alternatePaths: { es: pair.es, en: pair.en },
      ogTitle: page.ogTitle ?? page.title,
      ogDescription: page.ogDescription ?? page.description,
    };
  });
}
