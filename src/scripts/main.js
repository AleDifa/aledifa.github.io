(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const EASE = 'cubic-bezier(.16, 1, .3, 1)';

  /* ----------------------------------------------------------------
     1. Animazioni legate allo scroll
     d = quanta strada manca (in px) perche' la sezione arrivi in cima.
       data-x    -> spostamento orizzontale, in frazione di larghezza schermo
       data-y    -> spostamento verticale, in px per px di scroll
       data-fade -> quanto l'elemento e' trasparente quando entra
       data-out  -> (hero) spostamento extra mentre la sezione esce
  ----------------------------------------------------------------- */
  const track = $('.coaches__track');
  const scroller = $('.stories__scroller');
  const items = $$('[data-x], [data-y], [data-out]').map(el => ({
    el,
    section: el.closest('section, footer'),
    x: +el.dataset.x || 0,
    y: +el.dataset.y || 0,
    fade: +el.dataset.fade || 0,
    out: +el.dataset.out || 0,
  }));

  let vw, vh, rest = new Map(), pos = scrollY, last = 0, running = false;

  function measure() {
    vw = document.documentElement.clientWidth;
    vh = innerHeight;
    const max = document.documentElement.scrollHeight - vh;
    $$('section, footer').forEach(s => rest.set(s, Math.min(s.offsetTop, max)));
    render();
  }

  const distance = section => {
    // su schermi stretti l'elemento si assesta un po' prima, per leggere subito
    const early = vw <= 900 ? .3 * vh : 0;
    const d = Math.max(0, rest.get(section) - pos - early) * (vh / (vh - early));
    return Math.min(d, vh * 1.2);
  };

  function render() {
    const still = calm.matches;
    for (const i of items) {
      if (i.out) {
        i.el.style.translate = still ? '' : `0 ${(Math.min(pos, vh) * i.out).toFixed(1)}px`;
        continue;
      }
      const d = still ? 0 : distance(i.section);
      const small = vw <= 900 ? .35 : 1;
      i.el.style.translate = d ? `${(i.x * vw * d / vh).toFixed(1)}px ${(i.y * d * small).toFixed(1)}px` : '';
      if (i.fade) i.el.style.opacity = d ? Math.max(0, 1 - i.fade * d / vh).toFixed(3) : '';
    }
    settle();
    // le foto della sezione Media arrivano "a scala": 0, 0.5x, 1x
    const d = still ? 0 : distance(track.closest('section'));
    [...track.children].forEach((li, n) => {
      li.style.translate = d ? `0 ${(Math.min(n, 2) * .5 * d * (vw <= 900 ? .3 : 1)).toFixed(1)}px` : '';
    });
  }

  function settle() {
    // l'aggancio (scroll-snap) si attiva solo a card ferme, altrimenti calcola posizioni sbagliate
    scroller.classList.toggle('is-settled', calm.matches || distance(scroller.closest('section')) === 0);
  }

  function tick(now) {
    const dt = Math.min(50, now - last); last = now;
    const gap = scrollY - pos;
    if (Math.abs(gap) < .3) { pos = scrollY; running = false; }
    else { pos += gap * (1 - Math.exp(-dt / 70)); requestAnimationFrame(tick); }
    render();
  }
  function wake() {
    if (running) return;
    running = true; last = performance.now(); requestAnimationFrame(tick);
  }

  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', measure);
  addEventListener('load', measure);
  calm.addEventListener('change', render);
  new ResizeObserver(measure).observe(document.body);
  measure();

  /* ---------------------------- 2. Ancore ----------------------------
     (il menu mobile si chiude da solo: vedi menu.js) */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    const target = a && document.getElementById(a.hash.slice(1));
    if (!target) return;
    e.preventDefault();
    scrollTo({ top: target.offsetTop, behavior: calm.matches ? 'auto' : 'smooth' });
    history.pushState(null, '', a.hash);
    target.setAttribute('tabindex', '-1');
    target.style.outline = 'none';
    target.focus({ preventScroll: true });
  });

  /* ----------- 3. Footer: le parole si alternano in loop -----------
     Ogni 3 secondi le parole cambiano, senza animazione:
     "Equilibrio Calma Respiro" -> "Nina Yoga Ancona" -> "Equilibrio Calma Respiro"...
     Si vede solo la parola con la classe is-in. La larghezza di ogni parola
     segue quella visibile, cosi' anche le // restano al loro posto.
     Il giro parte solo quando la scritta e' sullo schermo. */
  const words = $('.words--footer');
  const flips = $$('.flip', words);
  const FACES = flips[0].children.length;
  let face = 0, loop = null;

  function sizeFlips() {
    flips.forEach(f => { f.style.width = f.children[face].offsetWidth + 'px'; });
  }
  function turnWords() {
    const next = (face + 1) % FACES;
    flips.forEach(f => {
      f.children[face].classList.remove('is-in');
      f.children[next].classList.add('is-in');
    });
    face = next;
    sizeFlips();
  }
  new IntersectionObserver(([e]) => {
    clearInterval(loop);
    loop = e.isIntersecting ? setInterval(turnWords, 3000) : null;
  }).observe(words);
  sizeFlips();
  document.fonts.ready.then(sizeFlips);
  addEventListener('resize', sizeFlips);

  /* ---------------- 4. Lezioni: le card degli stili ----------------
     "Scopri di più" apre il testo nascosto e diventa "Chiudi" */
  $$('.style-card__toggle').forEach(btn => {
    const more = btn.textContent, less = btn.dataset.less;
    btn.addEventListener('click', () => {
      const open = btn.closest('.style-card').classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open);
      btn.textContent = open ? less : more;
    });
  });

  // su telefono le card scorrono di lato: frecce tonde per andare avanti/indietro di una card
  const styles = $('.styles');
  const stylePrev = $('.js-style-prev'), styleNext = $('.js-style-next');
  function styleArrows() {
    const end = styles.scrollWidth - styles.clientWidth;
    stylePrev.hidden = styles.scrollLeft <= 4;
    styleNext.hidden = styles.scrollLeft >= end - 4;
  }
  function styleSlide(dir) {
    const [a, b] = styles.children;
    styles.scrollBy({ left: dir * (b.offsetLeft - a.offsetLeft), behavior: calm.matches ? 'auto' : 'smooth' });
  }
  stylePrev.addEventListener('click', () => styleSlide(-1));
  styleNext.addEventListener('click', () => styleSlide(1));
  styles.addEventListener('scroll', styleArrows, { passive: true });
  addEventListener('resize', styleArrows);
  styleArrows();

  /* ----------------------- 5. Carosello Media ----------------------- */
  let busy = false;

  // puntini sotto le foto (solo su telefono): uno per foto, quello chiaro e' la foto in primo piano
  const photoDots = [...$$('.coaches__dots button')];
  const PHOTOS = photoDots.length;   // nella pagina le foto sono ripetute due volte, i puntini no
  let photoAt = 0;
  function markPhotoDot() {
    photoDots.forEach((d, i) => {
      d.classList.toggle('is-active', i === photoAt);
      if (i === photoAt) d.setAttribute('aria-current', 'true');
      else d.removeAttribute('aria-current');
    });
  }

  async function move(dir) {
    if (busy) return;
    busy = true;
    photoAt = (photoAt + dir + PHOTOS) % PHOTOS;
    markPhotoDot();
    const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
    const opts = { duration: calm.matches ? 0 : 800, easing: EASE };
    if (dir > 0) {
      await track.animate([{ transform: 'none' }, { transform: `translateX(${-step}px)` }], opts).finished;
      track.append(track.firstElementChild);   // carosello infinito
    } else {
      track.prepend(track.lastElementChild);
      await track.animate([{ transform: `translateX(${-step}px)` }, { transform: 'none' }], opts).finished;
    }
    render();
    busy = false;
  }
  $('.js-coach-next').addEventListener('click', () => move(1));
  $('.js-coach-prev').addEventListener('click', () => move(-1));

  // toccando un puntino si va a quella foto, dal lato piu' corto
  photoDots.forEach((dot, i) => dot.addEventListener('click', async () => {
    if (busy) return;
    let steps = (i - photoAt + PHOTOS) % PHOTOS;
    const dir = steps <= PHOTOS / 2 ? 1 : -1;
    if (dir < 0) steps = PHOTOS - steps;
    while (steps-- > 0) await move(dir);
  }));

  let touchX = null;
  track.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1);
  });

  /* ------------------------- 6. Recensioni ------------------------- */
  function slide(dir) {
    const [a, b] = scroller.querySelectorAll('li');
    const step = b.offsetLeft - a.offsetLeft;
    const end = scroller.scrollWidth - scroller.clientWidth;
    let to = scroller.scrollLeft + dir * step;
    if (dir > 0 && scroller.scrollLeft >= end - 4) to = 0;      // dall'ultima si riparte
    if (dir < 0 && scroller.scrollLeft <= 4) to = end;
    scroller.scrollTo({ left: to, behavior: calm.matches ? 'auto' : 'smooth' });
  }
  $('.js-story-next').addEventListener('click', () => slide(1));
  $('.js-story-prev').addEventListener('click', () => slide(-1));

  // Puntini sotto le recensioni: uno per ogni posizione in cui si puo' fermare lo scorrimento
  // (su telefono una per recensione, sul computer meno perche' se ne vedono tre insieme).
  // Il puntino blu e' la posizione attuale; toccandone uno si va li'.
  const dotsBox = $('.js-story-dots');
  const storyStep = () => {
    const [a, b] = scroller.querySelectorAll('li');
    return b.offsetLeft - a.offsetLeft;
  };
  function markDot() {
    const dots = [...dotsBox.children];
    if (!dots.length) return;
    const end = scroller.scrollWidth - scroller.clientWidth;
    const at = scroller.scrollLeft >= end - 4
      ? dots.length - 1
      : Math.min(dots.length - 1, Math.round(scroller.scrollLeft / storyStep()));
    dots.forEach((d, i) => {
      d.classList.toggle('is-active', i === at);
      if (i === at) d.setAttribute('aria-current', 'true');
      else d.removeAttribute('aria-current');
    });
  }
  function buildDots() {
    const end = scroller.scrollWidth - scroller.clientWidth;
    const n = end > 4 ? Math.round(end / storyStep()) + 1 : 1;
    if (dotsBox.children.length !== n) {
      dotsBox.replaceChildren(...Array.from({ length: n }, (_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', `${dotsBox.dataset.label} ${i + 1}`);
        dot.addEventListener('click', () => scroller.scrollTo({ left: i * storyStep(), behavior: calm.matches ? 'auto' : 'smooth' }));
        return dot;
      }));
    }
    dotsBox.hidden = n < 2;
    markDot();
  }
  scroller.addEventListener('scroll', markDot, { passive: true });
  addEventListener('resize', buildDots);
  document.fonts.ready.then(buildDots);
  buildDots();

  // "Leggi di più": compare solo se il testo e' davvero tagliato
  const reviews = $$('.review');
  function checkClamp() {
    reviews.forEach(r => {
      if (r.classList.contains('is-open')) return;
      const t = $('.review__text', r);
      $('.review__more', r).hidden = t.scrollHeight <= t.clientHeight + 1;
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
  checkClamp();

  /* ---------------- 7. Video: attivi solo se visibili ---------------- */
  const io = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting && !calm.matches) target.play().catch(() => {});
    else target.pause();
  }), { rootMargin: '200px' });
  $$('video').forEach(v => io.observe(v));

})();
