const buttons = document.querySelectorAll('.filters button');
const places = document.querySelectorAll('article');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const type = button.dataset.type;
    buttons.forEach(b => b.setAttribute('aria-pressed', b === button));
    places.forEach(p => {
      p.hidden = type !== 'all' && p.dataset.type !== type;
    });
  });
});
