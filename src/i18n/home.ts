/* ------------------------------------------------------------------
   TESTI DELLA HOME, in italiano (it) e in inglese (en).
   Le due versioni hanno la stessa struttura: se cambi un testo in una
   lingua, ricordati di aggiornarlo anche nell'altra.
   Foto, date e nomi comuni alle due lingue sono in cima al file.
------------------------------------------------------------------- */

/* Foto della sezione Conosci Nina (i testi alternativi sono più sotto, per lingua).
   In futuro arriveranno da Instagram (tramite feedframer.com): per ora sono foto fisse.
   type = tipo di post, come su Instagram, e decide il simbolino in alto a destra:
     'carousel' = più foto (CAROUSEL_ALBUM), 'video' = reel/video (VIDEO), 'image' = foto singola (nessun simbolo) */
const photos: { src: string; w: number; h: number; pos: string; type: 'carousel' | 'video' | 'image' }[] = [
  { src: '/img/1.webp', w: 800, h: 860, pos: '50% 30%', type: 'carousel' },
  { src: '/img/2.webp', w: 750, h: 804, pos: '50% 50%', type: 'carousel' },
  { src: '/img/3.JPG', w: 660, h: 823, pos: '50% 50%', type: 'carousel' },
];

/* Le card degli stili di yoga, sotto i livelli. Foto di Nina; la prima e' un
   fotogramma del suo video public/video/pose.mp4. pos = parte della foto da tenere. */
const styleImgs = [
  { id: 'power-flow', src: '/img/lezioni.webp', w: 480, h: 720, pos: '50% 50%' },
  { id: 'basic-flow', src: '/img/vinyasa-flow.webp', w: 800, h: 860, pos: '42% 50%' },
  { id: 'hatha', src: '/img/2.webp', w: 750, h: 804, pos: '50% 50%' },
  { id: 'yin', src: '/img/3.JPG', w: 660, h: 823, pos: '68% 50%' },
  { id: 'restore', src: '/img/holistic.webp', w: 831, h: 524, pos: '25% 50%' },
];

/* RECENSIONI DI PROVA: testi inventati per il test del sito.
   Sostituirle con quelle vere da Google Maps prima della pubblicazione. */
const people = [
  { name: 'Giulia Marchetti', color: '#8e7cc3', date: '2026-12-14' },
  { name: 'Luca Bernardi', color: '#5b8a72', date: '2026-12-03' },
  { name: 'Sara Pieroni', color: '#c0846a', date: '2026-11-21' },
  { name: 'Francesca Coppari', color: '#5a7fa8', date: '2026-11-06' },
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

    /* Hero: le parole giganti, fisse */
    words: ['NINA', 'Yoga', 'ANCONA'],
    /* Titolo principale della pagina (h1): cosa e dove */
    heroTitle: 'Lezioni di yoga ad Ancona e nel Parco del Conero',
    /* come: tre informazioni brevi sotto il testo */
    heroFacts: ['Private e di gruppo', 'Tutti i livelli', "All'aperto, tra mare e colline"],
    heroText: "Lezioni di yoga tra il mare e la collina del Parco del Conero, una pratica che ti aiuta a trovare stabilità e calma, radicando corpo e mente nell'abbraccio della natura.",

    lessons: {
      title: 'Lezioni di yoga private e di gruppo',
      lead: 'Che tu sia alle prime armi o che tu stia spiccando il volo, qui trovi il percorso che più ti assomiglia.',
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
          alt: "Nina in una posizione dinamica di vinyasa su un tappetino all'aperto, sotto gli alberi",
        },
        {
          name: 'Basic Flow', tagline: 'I primi passi nel flusso.',
          more: 'Sequenze semplici e lente per imparare a collegare movimento e respiro, con tutto il tempo per capire ogni passaggio. Ideale per chi inizia o riprende dopo una pausa.',
          alt: 'Nina sorridente con una ghirlanda di fiori al collo',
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
          alt: 'Nina si scatta una foto allo specchio',
        },
      ]),
    },

    media: {
      label: 'Foto di Nina',
      roledescription: 'carosello',
      title: 'Conosci Nina',
      lead: "Dalla ginnastica agonistica all'India, passando per Bali e Copenaghen: un viaggio che oggi continua nel Parco del Conero.",
      role: 'Insegnante di Hatha, Vinyasa e Yin',
      bio: [
        "Ho scoperto lo yoga a 18 anni con l'acro-yoga, dopo dieci anni di ginnastica agonistica. Mi sono formata tra Copenaghen, Bali e Rishikesh, insegnando lungo la strada in Australia e in Danimarca.",
        'Oggi sono tornata in Italia, in un piccolo borgo nel Parco del Conero a due passi dal mare, per far nascere una piccola comunità di yoga. Se ti va, unisciti a me!',
      ],
      instagram: 'Seguimi su Instagram',
      prev: 'Foto precedente',
      next: 'Foto successiva',
      photos: zip(photos, [
        { alt: 'Nina sorridente con una ghirlanda di fiori, mostra il certificato di Rishikesh Yogkulam' },
        { alt: "Nina nella posizione dell'albero, in una sala di un antico palazzo indiano" },
        { alt: 'Nina seduta in meditazione su un tappetino, affacciata sul mare al tramonto' },
      ]),
    },

    styles: {
      title: ['Ritrovati in', 'ogni posizione'],
      lead: "Ogni posizione è un'occasione per ascoltarti. Lezioni all'aperto, tra rocce e mare, e in studio, per portare equilibrio e calma nel corpo e nella mente.",
      cta: 'Inizia il tuo percorso',
    },

    reviews: {
      title: 'Testimonianze e Certificazioni',
      score: 'Eccellente',
      rating: 'Valutazione 5 su 5',
      basedOn: (n: number) => `Basato su <strong>${n} recensioni</strong>`,
      all: 'Leggi tutte le recensioni →',
      listLabel: 'Elenco scorrevole delle recensioni',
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

    contact: {
      /* Footer: le parole giganti si alternano ogni 3 secondi, prima la riga 1 poi la 2 */
      words: [
        ['EQUILIBRIO', 'Calma', 'RESPIRO'],
        ['NINA', 'Yoga', 'ANCONA'],
      ],
      title: 'Yoga tra il mare e il Conero',
      cta: 'Prenota la tua lezione',
      email: 'Email',
      phone: 'Telefono',
      hours: 'Orari',
      where: 'Dove',
    },
  },

  en: {
    title: 'Yoga classes in Ancona and the Conero Park | Nina Yoga',
    description: 'Private and group yoga classes in Ancona and the Conero Park, Italy: Vinyasa, Hatha, Yin and Restore for all levels, outdoors between sea and hills.',

    words: ['NINA', 'Yoga', 'ANCONA'],
    heroTitle: 'Yoga classes in Ancona and the Conero Park',
    heroFacts: ['Private & group', 'All levels', 'Outdoors, between sea and hills'],
    heroText: 'Yoga classes between the sea and the hills of the Conero Park: a practice that helps you find stability and calm, grounding body and mind in the embrace of nature.',

    lessons: {
      title: 'Private and group yoga classes',
      lead: 'Whether you are just starting out or already taking flight, here you will find the path that suits you best.',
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
          alt: 'Nina in a dynamic vinyasa pose on a mat outdoors, under the trees',
        },
        {
          name: 'Basic Flow', tagline: 'First steps into the flow.',
          more: 'Simple, slow sequences to learn how to link movement and breath, with plenty of time to understand each step. Ideal if you are starting out or coming back after a break.',
          alt: 'Nina smiling with a flower garland around her neck',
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
          alt: 'Nina taking a photo of herself in a mirror',
        },
      ]),
    },

    media: {
      label: 'Photos of Nina',
      roledescription: 'carousel',
      title: 'Meet Nina',
      lead: 'From competitive gymnastics to India, by way of Bali and Copenhagen: a journey that continues today in the Conero Park.',
      role: 'Hatha, Vinyasa and Yin teacher',
      bio: [
        'I discovered yoga at 18 through acro-yoga, after ten years of competitive gymnastics. I trained in Copenhagen, Bali and Rishikesh, teaching along the way in Australia and Denmark.',
        "Today I am back in Italy, in a small village in the Conero Park a stone's throw from the sea, to grow a small yoga community. If you feel like it, join me!",
      ],
      instagram: 'Follow me on Instagram',
      prev: 'Previous photo',
      next: 'Next photo',
      photos: zip(photos, [
        { alt: 'Nina smiling with a flower garland, holding her Rishikesh Yogkulam certificate' },
        { alt: 'Nina in tree pose, in a hall of an ancient Indian palace' },
        { alt: 'Nina meditating on a mat, overlooking the sea at sunset' },
      ]),
    },

    styles: {
      title: ['Find yourself', 'in every pose'],
      lead: 'Every pose is a chance to listen to yourself. Classes outdoors, among rocks and sea, and in the studio, to bring balance and calm to body and mind.',
      cta: 'Start your journey',
    },

    reviews: {
      title: 'Testimonials and Certifications',
      score: 'Excellent',
      rating: 'Rating: 5 out of 5',
      basedOn: (n: number) => `Based on <strong>${n} reviews</strong>`,
      all: 'Read all reviews →',
      listLabel: 'Scrollable list of reviews',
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

    contact: {
      words: [
        ['BALANCE', 'Calm', 'BREATH'],
        ['NINA', 'Yoga', 'ANCONA'],
      ],
      title: 'Outdoor yoga, between the sea and the Conero',
      cta: 'Book your first class',
      email: 'Email',
      phone: 'Phone',
      hours: 'Hours',
      where: 'Where',
    },
  },
};
