/* ---------- Слайдер отзывов (без автокарусели) ---------- */
(function reviewsSlider() {
  const items = document.querySelectorAll('.review');
  const prev = document.querySelector('[data-review-prev]');
  const next = document.querySelector('[data-review-next]');
  if (!items.length) return;

  let index = 0;

  function show(i) {
    items.forEach((el, idx) => {
      el.classList.toggle('is-active', idx === i);
    });
  }

  function step(dir) {
    index = (index + dir + items.length) % items.length;
    show(index);
  }

  prev?.addEventListener('click', () => step(-1));
  next?.addEventListener('click', () => step(1));
})();
