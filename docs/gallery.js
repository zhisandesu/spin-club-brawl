const preview = document.getElementById('big-shot');
const original = document.getElementById('full-shot');
const title = document.getElementById('shot-title');
const caption = document.getElementById('shot-caption');
const choices = document.querySelectorAll('.choice');

for (const choice of choices) {
  choice.addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const thumbnail = choice.querySelector('img');
    preview.src = original.href = choice.href;
    preview.alt = thumbnail.alt;
    title.textContent = choice.querySelector('span').textContent;
    caption.textContent = choice.dataset.note;
    for (const other of choices) {
      if (other === choice) other.setAttribute('aria-current', 'true');
      else other.removeAttribute('aria-current');
    }
  });
}
