/* ---------- Отправка формы записи ---------- */
(function bookingForm() {
  const form = document.getElementById('booking-form');
  if (!form) return;

  const success = form.querySelector('.booking-form__success');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Простая валидация
    const name = form.querySelector('#name');
    const phone = form.querySelector('#phone');
    const service = form.querySelector('#service');

    if (!name.value.trim() || !phone.value.trim() || !service.value) {
      [name, phone, service].forEach((el) => {
        if (!el.value.trim()) {
          el.style.borderColor = '#7A2E3A';
          setTimeout(() => (el.style.borderColor = ''), 1500);
        }
      });
      return;
    }

    // Здесь — отправка на ваш бэкенд / сервис (Formspree, свой endpoint и т.д.)
    // Пример:
    // fetch('https://formspree.io/f/xxxxxx', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ name: name.value, phone: phone.value, service: service.value }),
    // });

    form.querySelector('button[type="submit"]').disabled = true;
    success.hidden = false;
    form.reset();
  });
})();
