import type { Locale } from './locales';

export const homeContent = {
  es: {
    path: '/',
    seo: {
      title: 'Xilófono Online — Toca el Xilófono Virtual Gratis',
      description:
        'Toca el xilófono online gratis desde tu navegador. Xilófono virtual con sonido real, notas Do Re Mi, teclado y canciones fáciles para aprender.',
      ogTitle: 'Xilófono Online — Toca el Xilófono Virtual Gratis',
      ogDescription:
        'Xilófono virtual interactivo con todas las notas. Toca con el ratón, el dedo o el teclado. Gratis y sin descargas.',
      ogLocale: 'es_ES',
    },
    schema: {
      name: 'Xilófono Online',
      description:
        'Xilófono virtual gratuito para tocar online con todas las notas de la escala de Do mayor.',
      currency: 'EUR',
    },
    brand: 'Xilófono Online',
    languageNavLabel: 'Idioma',
    hero: {
      before: 'Toca el ',
      emphasis: 'xilófono online',
      after: ', gratis y sin descargas',
      description:
        'Un xilófono virtual con todas las notas. Toca con el ratón, con el dedo en el móvil o con tu teclado, y aprende canciones fáciles nota a nota.',
    },
    instrument: {
      ariaLabel: 'Xilófono interactivo de 8 notas',
      noteAriaLabel: 'Nota {solfege} ({pitch})',
      notationSolfege: 'Notación: Do Re Mi',
      notationLetters: 'Notación: C D E',
      keysVisible: 'Teclas: visibles',
      keysHidden: 'Teclas: ocultas',
      keyboardHint: 'También puedes tocar con el teclado:',
      playButton: '▶ Escuchar',
      defaultNotation: 'solfege',
    },
    songs: {
      title: 'Canciones fáciles para xilófono',
      introduction:
        'Empieza con estas melodías populares. Pulsa «Escuchar» para ver cómo se iluminan las notas en el xilófono y después intenta repetirlas tú. Y cuando quieras más, tienes 10 <a href="/canciones-faciles-para-xilofono/">canciones fáciles para xilófono con notas de colores</a>, listas para seguir nota a nota.',
      items: [
        {
          title: 'Estrellita, ¿dónde estás?',
          notes: '<strong>Notas:</strong> Do Do Sol Sol La La Sol · Fa Fa Mi Mi Re Re Do',
        },
        {
          title: 'Martinillo (Frère Jacques)',
          notes: '<strong>Notas:</strong> Do Re Mi Do · Do Re Mi Do · Mi Fa Sol · Mi Fa Sol',
        },
        {
          title: 'Himno de la Alegría',
          notes: '<strong>Notas:</strong> Mi Mi Fa Sol · Sol Fa Mi Re · Do Do Re Mi · Mi Re Re',
        },
      ],
      guidesLabel: 'Guías de canciones para xilófono',
      guides: [
        {
          href: '/estrellita-xilofono/',
          title: 'Estrellita en xilófono',
          description: 'Notas de colores para tocar Estrellita en un xilófono infantil de 8 láminas.',
        },
        {
          href: '/cumpleanos-feliz-xilofono/',
          title: 'Cumpleaños feliz en xilófono',
          description: 'Adaptación fácil de Cumpleaños feliz con notas Do Re Mi.',
        },
        {
          href: '/himno-alegria-xilofono/',
          title: 'Himno de la Alegría en xilófono',
          description: 'Melodía sencilla para practicar movimientos por notas vecinas.',
        },
      ],
    },
    download: {
      title: 'Descarga las canciones para imprimir',
      description:
        '¿Prefieres practicar en papel o repartir las melodías en clase? Descarga gratis el PDF <strong>«10 canciones fáciles para xilófono»</strong>: incluye estas canciones y más, escritas con notas de colores para xilófonos de 8 láminas, listas para imprimir y usar en casa o en el aula. También puedes verlas todas en la página de <a href="/canciones-faciles-para-xilofono/">canciones fáciles para xilófono</a>.',
      label: '⬇ Descargar el PDF gratis',
    },
    sections: [
      {
        id: 'que-es',
        title: '¿Qué es un xilófono online?',
        paragraphs: [
          'Un xilófono online es un instrumento musical virtual que reproduce el sonido y el funcionamiento de un xilófono real directamente en el navegador. Cada lámina de color corresponde a una nota musical: las láminas más largas producen sonidos graves y las más cortas, sonidos agudos, exactamente igual que en el instrumento de percusión original.',
          'Esta versión utiliza síntesis de audio en tiempo real para imitar el timbre brillante y percusivo del xilófono de madera. No necesitas instalar nada ni crear una cuenta: funciona en ordenadores, tablets y móviles.',
          'Para saber más acerca de la historia de este instrumento de percusión, sus orígenes en Asia y África y sus variantes como la marimba o el vibráfono, puedes consultar el <a href="https://es.wikipedia.org/wiki/Xil%C3%B3fono" target="_blank" rel="noopener">artículo sobre el xilófono en Wikipedia</a>.',
        ],
      },
      {
        id: 'como-tocar',
        title: 'Cómo tocar el xilófono virtual',
        paragraphs: [
          'Hay tres formas de hacer sonar las láminas: haciendo clic con el ratón, tocando la pantalla en dispositivos táctiles, o usando las teclas de la fila central del teclado (de la A a la K). Cada lámina muestra su nota en solfeo (Do, Re, Mi, Fa, Sol, La, Si, Do) o en notación anglosajona (C, D, E, F, G, A, B, C), según la opción que elijas.',
          'Un buen ejercicio para empezar es tocar la escala completa de grave a agudo y de agudo a grave, primero despacio y luego cada vez más rápido. Después, prueba las canciones guiadas: el xilófono ilumina cada nota en orden para que puedas seguir la melodía.',
        ],
      },
      {
        id: 'notas',
        title: 'Las notas del xilófono',
        paragraphs: [
          'Este xilófono virtual incluye una octava completa en la escala de Do mayor, la misma afinación que la mayoría de xilófonos infantiles y escolares de 8 láminas. De grave a agudo, las notas son: <strong>Do (C5), Re (D5), Mi (E5), Fa (F5), Sol (G5), La (A5), Si (B5) y Do agudo (C6)</strong>.',
          'Con una octava en Do mayor se pueden tocar muchísimas melodías populares e infantiles, y es el rango ideal para dar los primeros pasos en educación musical: reconocer notas, trabajar el oído y practicar secuencias rítmicas sencillas. Si quieres ver la equivalencia completa, consulta la guía del <a href="/xilofono-online-con-notas/">xilófono online con notas Do Re Mi</a>.',
        ],
      },
      {
        id: 'para-ninos',
        title: 'Xilófono virtual para niños',
        paragraphs: [
          'El instrumento también sirve para actividades breves en casa o en clase: repetir patrones, subir y bajar la escala, o seguir canciones por colores. Tienes ideas concretas en la guía de <a href="/xilofono-virtual-para-ninos/">xilófono virtual para niños</a>.',
        ],
      },
    ],
    faqTitle: 'Preguntas frecuentes',
    faq: [
      {
        question: '¿El xilófono online es gratis?',
        answer:
          'Sí, es completamente gratuito. No requiere registro, descargas ni instalación: se toca directamente desde el navegador.',
      },
      {
        question: '¿Funciona en el móvil?',
        answer:
          'Sí. El xilófono es táctil y se adapta a pantallas pequeñas. En móviles y tablets basta con tocar las láminas con el dedo. Recuerda quitar el modo silencio para escuchar el sonido.',
      },
      {
        question: '¿Qué notas tiene este xilófono virtual?',
        answer:
          'Incluye las 8 notas de la escala de Do mayor: Do, Re, Mi, Fa, Sol, La, Si y Do agudo, la misma disposición que un xilófono escolar de 8 láminas.',
      },
      {
        question: '¿Puedo usarlo en clase de música?',
        answer:
          'Por supuesto. Es un recurso pensado también para docentes: funciona en pizarras digitales y ordenadores de aula, y las canciones guiadas ayudan al alumnado a seguir las melodías nota a nota.',
      },
      {
        question: '¿Xilófono se escribe con X o con S?',
        answer:
          'La forma correcta en español es «xilófono», con X, del griego <em>xylon</em> (madera) y <em>phōnē</em> (sonido). Aun así, es habitual verlo escrito como «silofono» o «xilofono» sin tilde en las búsquedas.',
      },
    ],
    footer: 'Xilófono Online · Un instrumento virtual gratuito para jugar y aprender música.',
  },
  en: {
    path: '/en/',
    seo: {
      title: 'Online Xylophone — Play a Free Virtual Xylophone',
      description:
        'Play a free online xylophone with realistic sound. Use your mouse, touchscreen or keyboard, learn easy songs and explore the notes from C to high C.',
      ogTitle: 'Online Xylophone — Play a Free Virtual Xylophone',
      ogDescription:
        'Play a colorful virtual xylophone with realistic sound, keyboard controls and easy songs. Free and ready in your browser.',
      ogLocale: 'en_US',
    },
    schema: {
      name: 'Online Xylophone',
      description:
        'Free virtual xylophone with realistic sound, eight notes and guided songs to play in your browser.',
      currency: 'USD',
    },
    brand: 'Online Xylophone',
    languageNavLabel: 'Language',
    hero: {
      before: 'Play an ',
      emphasis: 'online xylophone',
      after: ', free in your browser',
      description:
        'A virtual xylophone with eight colorful notes and realistic sound. Play with your mouse, tap the bars on mobile or use your keyboard, then learn easy songs note by note.',
    },
    instrument: {
      ariaLabel: 'Interactive eight-note xylophone',
      noteAriaLabel: 'Note {letter} ({pitch})',
      notationSolfege: 'Notes: Do Re Mi',
      notationLetters: 'Notes: C D E',
      keysVisible: 'Keyboard letters: shown',
      keysHidden: 'Keyboard letters: hidden',
      keyboardHint: 'You can also play with your keyboard:',
      playButton: '▶ Play',
      defaultNotation: 'letters',
    },
    songs: {
      title: 'Easy songs to play on xylophone',
      introduction:
        'Start with these familiar melodies. Press “Play” to watch each note light up, then try the same pattern yourself on the virtual xylophone.',
      items: [
        {
          title: 'Twinkle, Twinkle, Little Star',
          notes: '<strong>Notes:</strong> C C G G A A G · F F E E D D C',
        },
        {
          title: 'Frère Jacques',
          notes: '<strong>Notes:</strong> C D E C · C D E C · E F G · E F G',
        },
        {
          title: 'Ode to Joy',
          notes: '<strong>Notes:</strong> E E F G · G F E D · C C D E · E D D',
        },
      ],
      guidesLabel: 'Xylophone song guides',
      guides: [
        {
          href: '/en/twinkle-twinkle-little-star-xylophone/',
          title: 'Twinkle Twinkle on xylophone',
          description: 'Colored letter notes and practice tips for beginners.',
        },
        {
          href: '/en/happy-birthday-xylophone/',
          title: 'Happy Birthday on xylophone',
          description: 'An easy eight-note adaptation in C major.',
        },
        {
          href: '/en/ode-to-joy-xylophone/',
          title: 'Ode to Joy on xylophone',
          description: 'A familiar melody built mostly from neighboring notes.',
        },
      ],
    },
    download: null,
    sections: [
      {
        id: 'what-is-it',
        title: 'What is an online xylophone?',
        paragraphs: [
          'An online xylophone is a virtual musical instrument that recreates the layout and sound of a real xylophone in your browser. Every colored bar plays a different pitch: longer bars produce lower notes and shorter bars produce higher notes, just like the wooden bars on the acoustic percussion instrument.',
          'This version uses real-time audio synthesis to create a bright, percussive xylophone sound. There is nothing to install and no account to create; it works on computers, tablets and phones.',
          'To learn about the instrument’s history, construction and role in orchestral music, read the <a href="https://en.wikipedia.org/wiki/Xylophone" target="_blank" rel="noopener">Wikipedia article about the xylophone</a>.',
        ],
      },
      {
        id: 'how-to-play',
        title: 'How to play the virtual xylophone',
        paragraphs: [
          'Click the bars with a mouse, tap them on a touchscreen, or use the middle row of your keyboard from A to K. You can show the note names as letters (C, D, E, F, G, A, B, C) or switch to solfège (Do, Re, Mi, Fa, Sol, La, Si, Do).',
          'A simple first exercise is to play the full scale from the lowest bar to the highest, then come back down. Start slowly, listen to the distance between each note and gradually speed up. After that, use the guided songs above to practise short melodic patterns.',
        ],
      },
      {
        id: 'xylophone-notes',
        title: 'Xylophone notes from C to C',
        paragraphs: [
          'This online xylophone has one complete C-major octave, matching the layout used by many eight-bar children’s and classroom xylophones. From low to high, its notes are <strong>C5, D5, E5, F5, G5, A5, B5 and C6</strong>.',
          'Because C major uses no sharps or flats, the eight-note range is an approachable place to begin reading music, training your ear and learning familiar melodies. See the complete <a href="/en/online-xylophone-with-notes/">online xylophone note guide</a> for the letter and solfège names.',
        ],
      },
      {
        id: 'for-kids',
        title: 'A virtual xylophone for kids and classrooms',
        paragraphs: [
          'The large colored bars work well for short activities at home or in music class. Children can copy a pattern, play the scale up and down, match colors to notes or follow one of the guided songs. Find more ideas in the <a href="/en/virtual-xylophone-for-kids/">virtual xylophone for kids guide</a>.',
        ],
      },
    ],
    faqTitle: 'Frequently asked questions',
    faq: [
      {
        question: 'Is this online xylophone free?',
        answer:
          'Yes. It is completely free and works directly in your browser, with no registration, download or installation.',
      },
      {
        question: 'Does the virtual xylophone work on mobile?',
        answer:
          'Yes. The bars respond to touch and the layout adapts to phones and tablets. Make sure silent mode is off so you can hear the notes.',
      },
      {
        question: 'What notes are on this xylophone?',
        answer:
          'It includes the eight notes of a C-major scale: C, D, E, F, G, A, B and high C, covering one complete octave from C5 to C6.',
      },
      {
        question: 'Can I use it in a music classroom?',
        answer:
          'Yes. It works on classroom computers and interactive whiteboards, and the guided songs help students follow simple melodies one note at a time.',
      },
      {
        question: 'How do I play a song on the xylophone?',
        answer:
          'Choose one of the easy songs and press Play to watch its notes light up. Then repeat the same sequence by clicking, tapping or using the A-to-K keyboard keys.',
      },
    ],
    footer: 'Online Xylophone · A free virtual instrument for playing and learning music.',
  },
} as const satisfies Record<Locale, unknown>;
