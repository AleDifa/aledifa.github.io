/* ------------------------------------------------------------------
   DATI DI CONTATTO DI NINA: tutti in questo file.
   Compila i campi vuoti. Finché un campo resta vuoto, sul sito compare
   un segnaposto giallo "[DA INSERIRE: ...]" ben visibile.
------------------------------------------------------------------- */
export const contatti = {
  /** Usato anche dal pulsante "Prenota una lezione". Es. '+39 333 123 4567' */
  telefono: '+39 392 458 8449',
  /** Es. 'nome@dominio.it' */
  email: 'alessandro.difa93@gmail.com',
  /** Link completo al profilo. Es. 'https://www.instagram.com/nomeprofilo/'
      Finché è vuoto, "Seguimi su Instagram" si vede ma non è cliccabile. */
  instagram: '',
  /** Link completi alle pagine social, per i cerchi nel piè di pagina.
      Finché un campo è vuoto, il cerchio si vede ma non è cliccabile. */
  facebook: '',
  youtube: '',
  /** Una riga per fascia oraria, in italiano (it) e in inglese (en).
      Es. it: ['Lun e Mer · 18:30–20:00'], en: ['Mon & Wed · 6:30–8 pm'] */
  orari: {
    it: ['Dal lunedì alla domenica', 'dalle 10:00 alle 21:00'],
    en: ['Monday to Sunday', '10 am to 9 pm'],
  },
  /** Gli stessi orari nel formato che legge Google (giorni Mo Tu We Th Fr Sa Su).
      Es. 'Mo-Fr 18:30-20:00'. Aggiornalo insieme agli orari qui sopra. */
  orariGoogle: 'Mo-Su 10:00-21:00',
  /** Indirizzo provvisorio */
  indirizzo: ['Via del Poggio 2', 'Portonovo, Monte Conero (Ancona)'],
};

/** I social del piè di pagina (icone) e dei dati per Google */
export const socials = [
  { name: 'Facebook', icon: 'facebook', href: contatti.facebook },
  { name: 'Instagram', icon: 'instagram', href: contatti.instagram },
  { name: 'YouTube', icon: 'youtube', href: contatti.youtube },
];

export const telHref =contatti.telefono ? `tel:${contatti.telefono.replace(/[^\d+]/g, '')}` : undefined;
export const mailHref = contatti.email ? `mailto:${contatti.email}` : undefined;
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contatti.indirizzo.join(', '))}`;
