/* ---------- Reveal через Intersection Observer ---------- */
(function revealOnScroll() {
  const els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    els.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );

  els.forEach((el) => io.observe(el));
})();

/* ---------- Hero: запуск анимации подчёркивания ---------- */
(function heroUnderline() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  // Небольшая задержка, чтобы шрифты успели подгрузиться
  window.addEventListener('load', () => {
    requestAnimationFrame(() => hero.classList.add('is-revealed'));
  });

  // На случай если load не сработает вовремя
  setTimeout(() => hero.classList.add('is-revealed'), 800);
})();

/* ---------- Count-up для чисел доверия ---------- */
(function countUp() {
  const nums = document.querySelectorAll('[data-count]');
  if (!nums.length) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const animate = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    if (reduce) { el.textContent = target; return; }

    const duration = 1200;
    const start = performance.now();

    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    };
    requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  nums.forEach((n) => io.observe(n));
})();
