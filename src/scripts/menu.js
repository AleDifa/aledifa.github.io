/* Menu mobile: condiviso da tutte le pagine */
const nav = document.getElementById('nav');
const burger = document.querySelector('.burger');

if (nav && burger) {
  const setMenu = open => {
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
  };
  const closeMenu = () => { if (nav.classList.contains('is-open')) setMenu(false); };

  burger.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); burger.focus(); }
  });
  matchMedia('(min-width: 901px)').addEventListener('change', closeMenu);
}
