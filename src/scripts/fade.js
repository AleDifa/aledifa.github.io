/* I testi compaiono piano, salendo appena, quando ci si arriva scorrendo. Una volta sola per testo.
   Tutte le pagine (lo carica SiteFooter.astro). Senza JavaScript, o con "riduci movimento"
   attivo nel sistema, i testi si vedono subito. */

const TIME = 1400;   // durata, in millesimi di secondo: piu' alto = piu' lento
const STEP = 130;    // ritardo tra un testo e il successivo
const RISE = '1.75rem';   // quanto salgono

/* quali testi: la hero no, ha gia' la sua animazione */
const TEXTS = `
  .lessons__head h2, .lessons .card__head,
  .nina .split h2, .nina__who, .split__text > *, .nina__photos > .statement, .pill--insta,
  .stories__head > *, .review > *, .stories__all > *,
  .certs .card__meta, .certs h3, .certs__place,
  .post-card a > div > *, .prose > *, .article__end > *,
  .site-footer__cols > *, .site-footer__bottom > :not(svg)`;

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const waiting = new Map();   // elemento da osservare -> i testi che fa comparire
  const contacts = document.querySelector('.site-footer__cols > :last-child');
  document.querySelectorAll(TEXTS).forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight) return;   // gia' in vista all'apertura (o piu' su): resta com'e'
    /* nelle file che scorrono di lato basta che si veda la fila, cosi' sfogliando i testi ci sono gia' */
    /* l'ultima riga della pagina compare insieme ai contatti: sta sul bordo dello schermo, da sola non scatterebbe */
    const trigger = el.closest('.row') || (el.closest('.site-footer__bottom') ? contacts : el);
    waiting.set(trigger, [...(waiting.get(trigger) || []), el]);
    el.classList.add('is-waiting');
  });

  const watcher = new IntersectionObserver(entries => {
    const texts = entries.filter(e => e.isIntersecting).flatMap(({ target }) => {
      watcher.unobserve(target);
      return waiting.get(target);
    });
    texts.forEach((el, i) => {
      el.classList.remove('is-waiting');
      el.animate([{ opacity: 0, translate: `0 ${RISE}` }, { opacity: 1, translate: '0 0' }],
        { duration: TIME, delay: Math.min(i, 5) * STEP, easing: 'cubic-bezier(.2, .65, .25, 1)', fill: 'backwards' });
    });
  }, { rootMargin: '0px 0px -8% 0px' });   // parte quando il testo e' entrato un po' nello schermo
  waiting.forEach((_, trigger) => watcher.observe(trigger));
}
