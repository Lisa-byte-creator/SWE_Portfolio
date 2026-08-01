const codeText = "console.log('Open to opportunities 🚀');"
const target = document.getElementById('typed-code');
let i = 0;
function type() {
  if (i < codeText.length) {
    target.textContent += codeText.charAt(i);
    i++;
    setTimeout(type, 60);
  }
}
type();

const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('active');
  navToggle.setAttribute('aria-expanded', isOpen);
});