/* Comportamenti della home: scritte della hero, caroselli, card, immagini di Nina,
   foto ingrandite e recensioni. (Il menu del telefono e' in menu.js.) */
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------------- Hero ----------------
   Le scritte compaiono un secondo dopo l'immagine (animazione in style.css);
   cliccando su Home o sul logo ripartono da capo. */
document.addEventListener('click', e => {
  if (!e.target.closest('a[href="#home"]')) return;
  $('.hero__pic').getAnimations({ subtree: true }).forEach(a => { a.currentTime = 0; a.play(); });
});

/* ---------------- 1. Caroselli (lezioni e recensioni) ----------------
   Le frecce tonde, ai lati e a meta' altezza della foto (o della scheda), scorrono di una card;
   ai due estremi quella che non serve sparisce. */
$$('[data-carousel]').forEach(box => {
  const row = $('.row', box), prev = $('[data-prev]', box), next = $('[data-next]', box);
  const step = () => row.children[1].offsetLeft - row.children[0].offsetLeft;
  const go = dir => row.scrollBy({ left: dir * step(), behavior: calm.matches ? 'auto' : 'smooth' });
  const update = () => {
    const mid = ($('figure', row) || row).getBoundingClientRect();
    box.style.setProperty('--mid', `${mid.top + mid.height / 2 - box.getBoundingClientRect().top}px`);
    prev.hidden = row.scrollLeft < 5;
    next.hidden = row.scrollLeft > row.scrollWidth - row.clientWidth - 5;
  };
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  row.addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(row);
});

/* ---------------- 2. Card delle lezioni ----------------
   "Scopri di più" (sotto la foto) fa salire la descrizione sopra la foto e diventa "Chiudi" */
$$('.card__toggle').forEach(btn => {
  const more = btn.textContent.trim(), less = btn.dataset.less;
  btn.addEventListener('click', () => {
    const open = btn.closest('.card').classList.toggle('is-open');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? less : more;
  });
});

/* ---------------- 3. Foto di Nina: si aprono intere ---------------- */
const zoom = $('.zoom');
$$('[data-zoom]').forEach(btn => btn.addEventListener('click', () => {
  const from = $('img', btn), to = $('img', zoom);
  to.src = from.src;
  to.width = from.getAttribute('width');
  to.height = from.getAttribute('height');
  to.alt = btn.getAttribute('aria-label').replace(/^.*?: /, '');
  zoom.showModal();
}));
zoom.addEventListener('click', e => { if (e.target === zoom) zoom.close(); });   // toccando fuori si chiude

/* ---------------- 4. Le tre immagini di Nina ----------------
   Cambiano ogni 3 secondi, solo quando si vedono; col mouse sopra si fermano.
   Con i puntini si va subito a quella che si vuole. */
const portraits = $('.portraits');
const shots = [...$('.portraits__stage', portraits).children];
const dots = $$('.dots button', portraits);
let at = 0, timer, seen = false;
function show(i) {
  at = i;
  shots.forEach((el, n) => {
    el.classList.toggle('is-on', n === i);
    if (el.tagName !== 'VIDEO') return;
    if (n === i && seen && !calm.matches) { el.currentTime = 0; el.play().catch(() => {}); }
    else el.pause();
  });
  dots.forEach((d, n) => (n === i ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
}
function run() {
  clearInterval(timer);
  if (seen && !calm.matches && !portraits.matches(':hover')) timer = setInterval(() => show((at + 1) % shots.length), 3000);
}
dots.forEach((d, i) => d.addEventListener('click', () => { show(i); run(); }));
portraits.addEventListener('pointerenter', run);
portraits.addEventListener('pointerleave', run);
new IntersectionObserver(([e]) => { seen = e.isIntersecting; show(at); run(); }, { threshold: .2 }).observe(portraits);

/* ---------------- 5. Recensioni ----------------
   "Leggi di più" compare solo se il testo e' davvero tagliato */
const reviews = $$('.review');
function checkClamp() {
  reviews.forEach(r => {
    if (r.classList.contains('is-open')) return;
    const text = $('.review__text', r);
    $('.review__more', r).hidden = text.scrollHeight <= text.clientHeight + 1;
  });
}
reviews.forEach(r => {
  const btn = $('.review__more', r);
  const more = btn.textContent, less = btn.dataset.less;   // testi nella lingua della pagina
  btn.addEventListener('click', () => {
    const open = r.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? less : more;
  });
});
addEventListener('resize', checkClamp);
document.fonts.ready.then(checkClamp);
