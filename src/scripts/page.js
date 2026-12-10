const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}

menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width: 800px)').addEventListener('change', () => setMenu(false));

const slides = Array.from(document.querySelectorAll('#slides img'));
const count = document.querySelector('#count');
let current = 0;

function step(delta) {
  slides[current].hidden = true;
  current = (current + delta + slides.length) % slides.length;
  slides[current].hidden = false;
  count.textContent = `${current + 1} / ${slides.length}`;
}

document.querySelector('#prev').addEventListener('click', () => step(-1));
document.querySelector('#next').addEventListener('click', () => step(1));
