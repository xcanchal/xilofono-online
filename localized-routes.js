export const localizedRoutePairs = [
  { id: 'home', es: '/', en: '/en/' },
  {
    id: 'easy-songs',
    es: '/canciones-faciles-para-xilofono/',
    en: '/en/easy-xylophone-songs/'
  },
  {
    id: 'twinkle',
    es: '/estrellita-xilofono/',
    en: '/en/twinkle-twinkle-little-star-xylophone/'
  },
  {
    id: 'happy-birthday',
    es: '/cumpleanos-feliz-xilofono/',
    en: '/en/happy-birthday-xylophone/'
  },
  {
    id: 'ode-to-joy',
    es: '/himno-alegria-xilofono/',
    en: '/en/ode-to-joy-xylophone/'
  },
  {
    id: 'los-pollitos',
    es: '/los-pollitos-dicen-xilofono/',
    en: '/en/los-pollitos-dicen-xylophone/'
  },
  {
    id: 'kids',
    es: '/xilofono-virtual-para-ninos/',
    en: '/en/virtual-xylophone-for-kids/'
  },
  {
    id: 'notes',
    es: '/xilofono-online-con-notas/',
    en: '/en/online-xylophone-with-notes/'
  }
];

export const standardLocalizedRoutes = localizedRoutePairs.flatMap(({ es, en }) => [es, en]);
