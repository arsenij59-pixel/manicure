/* ---------- Фильтры портфолио ---------- */
(function portfolioFilters() {
  const grid = document.getElementById('portfolio-grid');
  const chips = document.querySelectorAll('.chip[data-filter]');
  if (!grid || !chips.length) return;

  const cards = Array.from(grid.querySelectorAll('.portfolio-card'));

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');

      const filter = chip.dataset.filter;

      cards.forEach((card) => {
        const tags = (card.dataset.tags || '').split(/\s+/);
        const match = filter === 'all' || tags.includes(filter);

        if (match) {
          card.classList.remove('is-hidden');
          // Плавное появление
          requestAnimationFrame(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          });
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(8px) scale(0.98)';
          // Скрываем после fade
          setTimeout(() => card.classList.add('is-hidden'), 250);
        }
      });
    });
  });
})();

/* ---------- Лайтбокс ---------- */
(function lightbox() {
  const modal = document.getElementById('lightbox');
  const img = modal?.querySelector('.lightbox__img');
  const closeBtn = modal?.querySelector('.lightbox__close');
  const cards = document.querySelectorAll('.portfolio-card');
  if (!modal || !img) return;

  function open(src, alt) {
    img.src = src;
    img.alt = alt || '';
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      const inner = card.querySelector('img');
      if (inner) open(inner.src, inner.alt);
    });
  });

  closeBtn?.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
})();
