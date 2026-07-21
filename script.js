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