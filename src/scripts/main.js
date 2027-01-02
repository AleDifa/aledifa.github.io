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
    /* misurata dentro la fila: cosi' non conta se in quel momento la fila sta ancora salendo (.reveal) */
    box.style.setProperty('--mid', `${row.offsetTop + mid.top - row.getBoundingClientRect().top + mid.height / 2}px`);
    prev.hidden = row.scrollLeft < 5;
    next.hidden = row.scrollLeft > row.scrollWidth - row.clientWidth - 5;
  };
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  row.addEventListener('scroll', update, { passive: true });
  const resized = new ResizeObserver(update);   // la fila, e il riquadro: se il titolo va a capo le frecce si spostano
  resized.observe(row);
  resized.observe(box);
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

/* ---------------- 3. Foto di Nina: si aprono intere ----------------
   Si clicca una foto e cresce fino al centro; si clicca di nuovo (o fuori, o "Chiudi", o Esc)
   e torna al suo posto. L'animazione la fa il browser (view transition); dove manca, si apre e basta. */
const zoom = $('.zoom'), big = $('img', zoom);
let small;   // la foto piccola da cui si e' partiti
function morph(from, to, change) {
  if (!document.startViewTransition || calm.matches) return change();
  from.style.viewTransitionName = 'photo';
  document.startViewTransition(async () => {
    from.style.viewTransitionName = '';
    await change();
    to.style.viewTransitionName = 'photo';
  }).finished.finally(() => { to.style.viewTransitionName = ''; });
}
$$('[data-zoom]').forEach(btn => btn.addEventListener('click', () => {
  small = $('img', btn);
  morph(small, big, async () => {
    big.src = small.src;
    big.width = small.getAttribute('width');
    big.height = small.getAttribute('height');
    big.alt = btn.getAttribute('aria-label').replace(/^.*?: /, '');
    zoom.showModal();
    await big.decode().catch(() => {});
  });
}));
const shut = e => { e.preventDefault(); if (zoom.open) morph(big, small, () => zoom.close()); };
zoom.addEventListener('click', shut);
zoom.addEventListener('cancel', shut);   // tasto Esc o "indietro" del telefono

/* ---------------- Puntini ---------------- */
const mark = (dots, i) => dots.forEach((d, n) => (n === i ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
/* sotto le foto e le recensioni, sul telefono: seguono la fila (l'elemento subito prima) mentre scorre,
   e toccandone uno si va a quella foto */
$$('[data-dots]').forEach(nav => {
  const row = nav.previousElementSibling, items = [...row.children], dots = [...nav.children];
  const mid = el => { const r = el.getBoundingClientRect(); return r.left + r.width / 2; };
  dots.forEach((d, i) => d.addEventListener('click', () =>
    row.scrollBy({ left: mid(items[i]) - mid(row), behavior: calm.matches ? 'auto' : 'smooth' })));
  row.addEventListener('scroll', () => {
    const max = row.scrollWidth - row.clientWidth;
    if (max > 0) mark(dots, Math.round(row.scrollLeft / max * (items.length - 1)));
  }, { passive: true });
});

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
  mark(dots, i);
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
