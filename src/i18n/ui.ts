/* ------------------------------------------------------------------
   LINGUE DEL SITO: italiano (principale, indirizzi senza prefisso)
   e inglese (stesse pagine sotto /en/).
   Qui ci sono i testi comuni a tutte le pagine (menu, piè di pagina, blog).
   I testi della home sono in src/i18n/home.ts.
------------------------------------------------------------------- */
export type Lang = 'it' | 'en';

/** Lingua della pagina, ricavata dall'indirizzo: /en/... = inglese */
export const getLang = (url: URL): Lang => (/^\/en(\/|$)/.test(url.pathname) ? 'en' : 'it');

/** Indirizzo di una pagina nella lingua scelta: localize('en', '/blog/') -> '/en/blog/' */
export const localize = (lang: Lang, path: string) => (lang === 'it' ? path : `/en${path}`);

/** La stessa pagina nell'altra lingua */
export const switchPath = (url: URL) =>
  getLang(url) === 'en' ? url.pathname.replace(/^\/en/, '') || '/' : `/en${url.pathname}`;

export const ui = {
  it: {
    locale: 'it-IT',
    skip: 'Vai al contenuto',
    navLabel: 'Principale',
    nav: { home: 'Home', lezioni: 'Lezioni', media: 'Media', recensioni: 'Testimonianze', blog: 'Blog', contatti: 'Contatti' },
    menu: 'Menu',
    /* cerchio con la bandiera: porta alla versione inglese */
    switchLabel: 'Read this site in English',
    footerLabel: 'Piè di pagina',
    logoHome: 'Nina Yoga, torna alla home',
    place: 'Parco del Conero, Ancona',
    /* piè di pagina: frase sotto il logo, titoli delle colonne e riga in fondo */
    footer: {
      about: "Lezioni di yoga private e di gruppo, all'aperto tra il mare e le colline del Parco del Conero.",
      quick: 'Link rapidi',
      classes: 'Lezioni',
      contact: 'Contatti',
      rights: 'Tutti i diritti riservati.',
    },
    blog: {
      title: 'Blog | Nina Yoga',
      description: 'Appunti sulla pratica, sugli stili di yoga e sulla vita sul tappetino, dal Parco del Conero.',
      lead: 'Appunti sulla pratica, sugli stili e sulla vita sul tappetino, scritti tra un viaggio e una lezione.',
      readTime: 'min di lettura',
      readMore: "Leggi l'articolo",
      back: '← Tutti gli articoli',
      endQuestion: 'Vuoi provare una lezione?',
      book: 'Prenota una lezione',
    },
  },
  en: {
    locale: 'en-GB',
    skip: 'Skip to content',
    navLabel: 'Main',
    nav: { home: 'Home', lezioni: 'Classes', media: 'Media', recensioni: 'Testimonials', blog: 'Blog', contatti: 'Contact' },
    menu: 'Menu',
    /* cerchio con la bandiera: porta alla versione italiana */
    switchLabel: 'Leggi il sito in italiano',
    footerLabel: 'Footer',
    logoHome: 'Nina Yoga, back to the home page',
    place: 'Conero Park, Ancona',
    footer: {
      about: 'Private and group yoga classes, outdoors between the sea and the hills of the Conero Park.',
      quick: 'Quick links',
      classes: 'Classes',
      contact: 'Contact',
      rights: 'All rights reserved.',
    },
    blog: {
      title: 'Blog | Nina Yoga',
      description: 'Notes on practice, yoga styles and life on the mat, from the Conero Park.',
      lead: 'Notes on practice, styles and life on the mat, written between a journey and a class.',
      readTime: 'min read',
      readMore: 'Read the article',
      back: '← All articles',
      endQuestion: 'Would you like to try a class?',
      book: 'Book a class',
    },
  },
} as const;
