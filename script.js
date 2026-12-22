// Menu filter: DOM manipulation with click events
const buttons = document.querySelectorAll('.filters button');
buttons.forEach(button => {
  button.addEventListener('click', () => {
    buttons.forEach(b => b.setAttribute('aria-pressed', b === button));
    document.querySelectorAll('.products article').forEach(item => {
      item.hidden = button.dataset.filter !== 'all' && item.dataset.type !== button.dataset.filter;
    });
  });
});

// Contact form validation: submit event
const form = document.getElementById('orderForm');
const status = document.getElementById('formStatus');
form.addEventListener('submit', event => {
  event.preventDefault();
  const rules = {
    name: value => value.length >= 2,
    email: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    message: value => value.length >= 10
  };
  const errors = [];
  for (const [id, isValid] of Object.entries(rules)) {
    const field = document.getElementById(id);
    const ok = isValid(field.value.trim());
    field.classList.toggle('invalid', !ok);
    if (!ok) errors.push(id);
  }
  status.textContent = errors.length
    ? 'Please check: ' + errors.join(', ') + ' (name 2+ letters, valid email, message 10+ characters).'
    : 'Your details look good. This demo does not send messages.';
});
