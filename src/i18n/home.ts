/* ------------------------------------------------------------------
   TESTI DELLA HOME, in italiano (it) e in inglese (en).
   Le due versioni hanno la stessa struttura: se cambi un testo in una
   lingua, ricordati di aggiornarlo anche nell'altra.
   Foto, date e nomi comuni alle due lingue sono in cima al file.
------------------------------------------------------------------- */

/* Le tre immagini di Nina sotto "Conosci Nina": cambiano da sole ogni 3 secondi.
   La terza e' un breve video muto (video), src e' il suo primo fotogramma. */
const portraits: { src: string; w: number; h: number; pos: string; video?: string }[] = [
  { src: '/img/1.webp', w: 800, h: 860, pos: '50% 40%' },
  { src: '/img/3.JPG', w: 660, h: 823, pos: '50% 60%' },
  { src: '/img/nina-in-movimento.webp', w: 720, h: 800, pos: '50% 50%', video: '/video/nina-in-movimento.mp4' },
];

/* Le cinque foto quadrate sopra "Seguimi su Instagram" (i testi alternativi sono più sotto, per lingua).
   In futuro arriveranno da Instagram (tramite feedframer.com): per ora sono foto fisse.
   pos = parte della foto da tenere nel quadrato; toccandola si apre intera. */
const photos = [
  { src: '/img/2.webp', w: 750, h: 804, pos: '50% 100%' },
  { src: '/img/lezioni-1.webp', w: 549, h: 800, pos: '50% 72%' },
  { src: '/img/nina-specchio.webp', w: 524, h: 524, pos: '50% 50%' },
  { src: '/img/holistic.webp', w: 600, h: 763, pos: '50% 35%' },
  { src: '/img/tappetini.webp', w: 352, h: 624, pos: '50% 78%' },
];

/* Le card degli stili di yoga. pos = parte della foto da tenere. */
const styleImgs = [
  { id: 'power-flow', src: '/img/lezioni.webp', w: 601, h: 822, pos: '50% 30%' },
  { id: 'basic-flow', src: '/img/vinyasa-flow.webp', w: 480, h: 720, pos: '50% 40%' },
  { id: 'hatha', src: '/img/2.webp', w: 750, h: 804, pos: '50% 50%' },
  { id: 'yin', src: '/img/3.JPG', w: 660, h: 823, pos: '68% 50%' },
  { id: 'restore', src: '/img/holistic.webp', w: 600, h: 763, pos: '25% 50%' },
];

/* RECENSIONI DI PROVA: testi inventati per il test del sito.
   Sostituirle con quelle vere da Google Maps prima della pubblicazione. */
const people = [
  { name: 'Giulia Marchetti', date: '2026-12-14' },
  { name: 'Luca Bernardi', date: '2026-12-03' },
  { name: 'Sara Pieroni', date: '2026-11-21' },
  { name: 'Francesca Coppari', date: '2026-11-06' },
];

const certs = [
  { src: '/img/cert-1.webp', w: 481, h: 377, hours: 200, school: 'Bend it Like Buddha', year: '2020' },
  { src: '/img/cert-2.webp', w: 541, h: 393, hours: 200, school: 'Yogmantra', year: '2022' },
  { src: '/img/cert-3.webp', w: 532, h: 374, hours: 300, school: 'Rishikesh Yogkulam', year: '2024' },
];

const zip = <A, B>(a: A[], b: B[]) => a.map((x, i) => ({ ...x, ...b[i] }));

export const home = {
  it: {
    /* Titolo e descrizione per Google: prima le parole che le persone cercano */
    title: 'Lezioni di yoga ad Ancona e nel Parco del Conero | Nina Yoga',
    description: "Lezioni di yoga private e di gruppo ad Ancona e nel Parco del Conero: Vinyasa, Hatha, Yin e Restore per tutti i livelli, all'aperto tra mare e colline.",

    /* Hero: le parole grandi nel cielo dell'illustrazione */
    words: ['NINA', 'Yoga', 'ANCONA'],
    heroAlt: 'Illustrazione della baia di Portonovo: il mare turchese, la spiaggia con le case bianche e i boschi del Conero',
    /* Titolo principale della pagina (h1): cosa e dove */
    heroTitle: "Lezioni di yoga ad Ancona nel Parco del Conero alla Torre del Poggio",
    /* come: tre informazioni brevi sotto l'illustrazione */
    heroFacts: ['Private e di gruppo', 'Tutti i livelli', "All'aperto, tra mare e colline"],
    heroText: "Pratichiamo all'aperto, in mezzo alla natura, in un posto con vista sul mare, sulle colline e sul tramonto. Le lezioni sono private o di gruppo e vanno bene per tutti i livelli, anche se non hai mai provato. Se vuoi saperne di più contattami, ti racconto tutto volentieri.",

    lessons: {
      title: 'LEZIONI disponibili',
      book: 'Prenota una lezione',
      stylesLabel: 'Stili di yoga',
      prev: 'Stile precedente',
      next: 'Stile successivo',
      more: 'Scopri di più',
      less: 'Chiudi',
      styles: zip(styleImgs, [
        {
          name: 'Power Flow Vinyasa', tagline: 'Forza e fluidità, a ritmo di respiro.',
          more: 'Una pratica dinamica e intensa: le posizioni si legano una all\'altra seguendo il respiro, in un flusso continuo che scalda il corpo e costruisce forza e resistenza. Per chi ama muoversi e mettersi alla prova.',
          alt: "Locandina di una pratica di vinyasa con Nina: una lezione di gruppo sul prato, all'aperto",
        },
        {
          name: 'Basic Flow', tagline: 'I primi passi nel flusso.',
          more: 'Sequenze semplici e lente per imparare a collegare movimento e respiro, con tutto il tempo per capire ogni passaggio. Ideale per chi inizia o riprende dopo una pausa.',
          alt: "Nina in una posizione dinamica di vinyasa su un tappetino all'aperto, sotto gli alberi",
        },
        {
          name: 'Hatha Yoga', tagline: 'Radici, allineamento ed equilibrio.',
          more: "Posizioni tenute più a lungo, con attenzione all'allineamento e al respiro. Costruisce stabilità e consapevolezza del corpo: è la base da cui nasce ogni altra pratica.",
          alt: "Nina nella posizione dell'albero, in una sala di un antico palazzo indiano",
        },
        {
          name: 'Yin Yoga', tagline: 'Lentezza e ascolto profondo.',
          more: "Posizioni a terra mantenute per alcuni minuti, che lavorano in profondità su articolazioni e tessuti connettivi. Calma il sistema nervoso e insegna a restare con quello che c'è.",
          alt: 'Nina seduta su un tappetino, affacciata sul mare',
        },
        {
          name: 'Restore', tagline: 'Riposo profondo per corpo e mente.',
          more: 'Una pratica dolce e rigenerante, con cuscini, coperte e altri supporti: posizioni comode, respiro lento e rilassamento guidato. Perfetta per recuperare energie dopo giornate intense.',
          alt: 'Lezione di yoga di gruppo in un parco, con le braccia tese verso il cielo',
        },
      ]),
    },

    media: {
      label: 'Foto di Nina',
      dot: "Vai all'immagine",   /* i tre puntini, per lo screen reader: "Vai all'immagine 2" */
      portraits: zip(portraits, [
        { alt: 'Nina sorridente con una ghirlanda di fiori, mostra il diploma di Rishikesh Yogkulam' },
        { alt: 'Nina in meditazione davanti al mare di Portonovo, con la torre sullo sfondo' },
        { alt: 'Nina in movimento durante una sequenza di vinyasa, sotto un albero' },
      ]),
      title: 'Conosci Nina',
      lead: "Dalla ginnastica agonistica all'India, passando per Bali e Copenaghen: un viaggio che oggi continua nel Parco del Conero.",
      role: 'Insegnante di Hatha, Vinyasa e Yin',
      bio: [
        "Ho scoperto lo yoga a 18 anni con l'acro-yoga, quasi per gioco. Venivo da dieci anni di ginnastica agonistica e sul tappetino ho trovato un equilibrio nuovo.",
        "Poi sono partita con lo zaino in spalla e ho praticato con insegnanti diversi in giro per il mondo. Durante il primo lockdown vivevo su un'isola messicana: tra un workshop di yoga e uno di meditazione ho capito che volevo insegnare.",
        "Ho completato la prima formazione di 200 ore online, a Copenaghen, e ho continuato a Bali con Vinyasa e Yin. Ho iniziato a insegnare mentre vivevo in Australia, poi ho tenuto lezioni di stili diversi in uno studio di Copenaghen. A marzo 2024 ho completato un corso intensivo di 300 ore a Rishikesh, in India.",
        "Oggi sono tornata in Italia, in un piccolo borgo nel Parco del Conero, a pochi minuti dalla spiaggia di Portonovo. Qui vorrei far nascere una piccola comunità di yoga, aperta a chiunque abbia voglia di scoprire questo posto bellissimo e trovare un po' di pace.",
      ],
      instagram: 'Seguimi su Instagram',
      zoom: 'Ingrandisci la foto',   /* per lo screen reader */
      close: 'Chiudi',
      photos: zip(photos, [
        { alt: "Nina nella posizione dell'albero, in una sala di un antico palazzo indiano" },
        { alt: 'Lezione di yoga di gruppo su un prato, sotto un grande cielo azzurro' },
        { alt: 'Nina si scatta una foto allo specchio' },
        { alt: 'Lezione di yoga di gruppo in un parco, con le braccia tese verso il cielo' },
        { alt: 'Tappetini stesi sul prato, sotto un albero' },
      ]),
    },

    reviews: {
      title: 'Testimonianze e Certificazioni',
      all: 'Leggi tutte le recensioni',
      listLabel: 'Elenco scorrevole delle recensioni',
      dot: 'Vai alla recensione',   /* i puntini, per lo screen reader */
      googleLabel: 'Recensione Google',
      stars: '5 stelle su 5',
      more: 'Leggi di più',
      less: 'Mostra meno',
      prev: 'Recensioni precedenti',
      next: 'Recensioni successive',
      items: zip(people, [
        { text: 'Ho iniziato con le lezioni di Hatha senza nessuna esperienza e Nina mi ha messa subito a mio agio. Spiega ogni posizione con calma, corregge con delicatezza e rispetta i tempi di ognuno. Dopo due mesi la mia schiena ringrazia!' },
        { text: "La lezione di Vinyasa al tramonto, sulla terrazza davanti al mare, è stata un'esperienza bellissima. Sequenze fluide, ritmo giusto e tanta energia positiva. Si sente che Nina si è formata in giro per il mondo: ogni lezione ha qualcosa di nuovo." },
        { text: "Lo Yin con Nina è diventato il mio appuntamento fisso del giovedì sera. Esco ogni volta più leggera e con la testa sgombra. Gruppo piccolo, atmosfera accogliente e un'insegnante preparata e attenta a tutti." },
        { text: "Pratico yoga da anni e cercavo un'insegnante che mi facesse crescere: con il livello avanzato ho finalmente lavorato su inversioni ed equilibri in sicurezza. Preparazione seria, tanta passione e un posto magico nel Parco del Conero. Consigliatissima!" },
      ]),
    },

    certs: {
      label: 'Certificazioni',
      items: zip(certs, [
        { hoursLabel: 'YTT 200 ore', place: 'Online' },
        { hoursLabel: 'YTT 200 ore', place: 'Bali, Indonesia' },
        { hoursLabel: 'YTT 300 ore', place: 'Rishikesh, India' },
      ]),
      alt: (hours: string, school: string) => `Certificato ${hours} di ${school} intestato a Nina Daniele`,
    },

    /* i testi del piè di pagina sono in src/i18n/ui.ts (footer), perché è uguale in tutte le pagine */
  },

  en: {
    title: 'Yoga classes in Ancona and the Conero Park | Nina Yoga',
    description: 'Private and group yoga classes in Ancona and the Conero Park, Italy: Vinyasa, Hatha, Yin and Restore for all levels, outdoors between sea and hills.',

    words: ['NINA', 'Yoga', 'ANCONA'],
    heroAlt: 'Illustration of Portonovo bay: turquoise sea, the beach with its white houses and the woods of Mount Conero',
    heroTitle: "Yoga classes in Ancona, in the Conero Park, at Torre del Poggio",
    heroFacts: ['Private & group', 'All levels', 'Outdoors, between sea and hills'],
    heroText: "We practise outdoors, surrounded by nature, in a place that looks out over the sea, the hills and the sunset. Classes are private or in a group and suit every level, even if you have never tried yoga before. If you would like to know more, get in touch: I will be happy to tell you about it.",

    lessons: {
      title: 'Available CLASSES',
      book: 'Book a class',
      stylesLabel: 'Yoga styles',
      prev: 'Previous style',
      next: 'Next style',
      more: 'Find out more',
      less: 'Close',
      styles: zip(styleImgs, [
        {
          name: 'Power Flow Vinyasa', tagline: 'Strength and fluidity, to the rhythm of the breath.',
          more: 'A dynamic, intense practice: poses link one to the next following the breath, in a continuous flow that warms the body and builds strength and endurance. For those who love to move and challenge themselves.',
          alt: 'Poster for a vinyasa practice with Nina: a group class on the grass, outdoors',
        },
        {
          name: 'Basic Flow', tagline: 'First steps into the flow.',
          more: 'Simple, slow sequences to learn how to link movement and breath, with plenty of time to understand each step. Ideal if you are starting out or coming back after a break.',
          alt: 'Nina in a dynamic vinyasa pose on a mat outdoors, under the trees',
        },
        {
          name: 'Hatha Yoga', tagline: 'Roots, alignment and balance.',
          more: 'Poses are held for longer, with attention to alignment and breath. It builds stability and body awareness: the foundation every other practice grows from.',
          alt: 'Nina in tree pose, in a hall of an ancient Indian palace',
        },
        {
          name: 'Yin Yoga', tagline: 'Slowness and deep listening.',
          more: 'Floor poses held for a few minutes, working deeply on joints and connective tissue. It calms the nervous system and teaches you to stay with what is there.',
          alt: 'Nina sitting on a mat, overlooking the sea',
        },
        {
          name: 'Restore', tagline: 'Deep rest for body and mind.',
          more: 'A gentle, regenerating practice with cushions, blankets and other props: comfortable poses, slow breathing and guided relaxation. Perfect for recharging after intense days.',
          alt: 'Group yoga class in a park, arms stretching up to the sky',
        },
      ]),
    },

    media: {
      label: 'Photos of Nina',
      dot: 'Go to image',
      portraits: zip(portraits, [
        { alt: 'Nina smiling with a flower garland, holding her Rishikesh Yogkulam diploma' },
        { alt: 'Nina meditating by the sea in Portonovo, with the tower in the background' },
        { alt: 'Nina moving through a vinyasa sequence, under a tree' },
      ]),
      title: 'Meet Nina',
      lead: 'From competitive gymnastics to India, by way of Bali and Copenhagen: a journey that continues today in the Conero Park.',
      role: 'Hatha, Vinyasa and Yin teacher',
      bio: [
        'I discovered yoga at 18 through acro-yoga, almost as a game. I had ten years of competitive gymnastics behind me, and on the mat I found a new balance.',
        "Then I set off with a backpack, practising with different teachers around the world. During the first lockdown I was living on a Mexican island: between yoga and meditation workshops, I realised I wanted to teach.",
        'I completed my first 200-hour training online, in Copenhagen, and carried on in Bali with Vinyasa and Yin. I started teaching while living in Australia, then taught different styles in a studio in Copenhagen. In March 2024 I completed an intensive 300-hour course in Rishikesh, India.',
        "Today I am back in Italy, in a small village in the Conero Park, a few minutes from Portonovo beach. I would love to grow a small yoga community here, open to anyone who wants to discover this beautiful place and find a little peace.",
      ],
      instagram: 'Follow me on Instagram',
      zoom: 'Enlarge photo',
      close: 'Close',
      photos: zip(photos, [
        { alt: 'Nina in tree pose, in a hall of an ancient Indian palace' },
        { alt: 'Group yoga class on a lawn, under a big blue sky' },
        { alt: 'Nina taking a photo of herself in a mirror' },
        { alt: 'Group yoga class in a park, arms stretching up to the sky' },
        { alt: 'Yoga mats laid out on the grass, under a tree' },
      ]),
    },

    reviews: {
      title: 'Testimonials and Certifications',
      all: 'Read all reviews',
      listLabel: 'Scrollable list of reviews',
      dot: 'Go to review',
      googleLabel: 'Google review',
      stars: '5 out of 5 stars',
      more: 'Read more',
      less: 'Show less',
      prev: 'Previous reviews',
      next: 'Next reviews',
      items: zip(people, [
        { text: 'I started the Hatha classes with no experience at all, and Nina put me at ease straight away. She explains every pose calmly, corrects you gently and respects everyone’s pace. Two months in, my back is thanking me!' },
        { text: 'The sunset Vinyasa class on the terrace overlooking the sea was a beautiful experience. Fluid sequences, just the right pace and lots of positive energy. You can tell Nina trained all over the world: every class brings something new.' },
        { text: 'Yin with Nina has become my regular Thursday evening appointment. I always leave feeling lighter and with a clear head. A small group, a welcoming atmosphere and a well-prepared teacher who looks after everyone.' },
        { text: 'I have been practising yoga for years and was looking for a teacher who would help me grow: in the advanced classes I have finally worked on inversions and arm balances safely. Serious training, lots of passion and a magical spot in the Conero Park. Highly recommended!' },
      ]),
    },

    certs: {
      label: 'Certifications',
      items: zip(certs, [
        { hoursLabel: '200-hour YTT', place: 'Online' },
        { hoursLabel: '200-hour YTT', place: 'Bali, Indonesia' },
        { hoursLabel: '300-hour YTT', place: 'Rishikesh, India' },
      ]),
      alt: (hours: string, school: string) => `${hours} certificate from ${school}, issued to Nina Daniele`,
    },

  },
};
