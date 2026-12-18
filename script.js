const glow = document.querySelector('.cursor-glow');
window.addEventListener('pointermove', (event) => {
  if (window.innerWidth <= 650) return;
  glow.style.opacity = '1';
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});
window.addEventListener('pointerleave', () => glow.style.opacity = '0');

const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => navLinks.classList.remove('open')));

const stage = document.querySelector('#portraitStage');
if (window.matchMedia('(pointer:fine)').matches) {
  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    stage.querySelector('.portrait-frame').style.transform = `rotateY(${x * 7}deg) rotateX(${-y * 6}deg)`;
  });
  stage.addEventListener('pointerleave', () => {
    stage.querySelector('.portrait-frame').style.transform = 'rotateY(0) rotateX(0)';
  });
}


// Theme switch: dark is the default; remember the visitor's choice.
const themeToggle = document.querySelector('#themeToggle');
const savedTheme = localStorage.getItem('khaled-theme');
if (savedTheme === 'light') document.body.classList.add('light-mode');
function updateThemeButton() {
  const light = document.body.classList.contains('light-mode');
  themeToggle.innerHTML = light ? '☾ <span>DARK</span>' : '☼ <span>LIGHT</span>';
  themeToggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#f4f7fc' : '#07090e');
}
updateThemeButton();
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  localStorage.setItem('khaled-theme', document.body.classList.contains('light-mode') ? 'light' : 'dark');
  updateThemeButton();
});
