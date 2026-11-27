/* ---------- Шапка: скрытие при скролле вниз ---------- */
(function headerScroll() {
  const header = document.getElementById('header');
  if (!header) return;

  let lastY = window.scrollY;
  const threshold = 80;

  function onScroll() {
    const y = window.scrollY;
    if (y > threshold && y > lastY + 4) {
      header.classList.add('header--hidden');
    } else if (y < lastY - 4 || y <= threshold) {
      header.classList.remove('header--hidden');
    }
    lastY = y;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ---------- Липкая кнопка «Записаться» ---------- */
(function stickyCta() {
  const cta = document.getElementById('sticky-cta');
  const hero = document.querySelector('.hero');
  if (!cta || !hero) return;

  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) cta.classList.remove('is-visible');
      else cta.classList.add('is-visible');
    },
    { rootMargin: '-20% 0px 0px 0px' }
  );
  io.observe(hero);
})();

/* ---------- Плавная прокрутка с отступом под шапку ---------- */
(function smoothAnchors() {
  const header = document.getElementById('header');
  const offset = header ? header.offsetHeight + 8 : 80;

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();
