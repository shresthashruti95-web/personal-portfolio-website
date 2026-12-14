document.documentElement.classList.add('js');
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu
const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.matches('a')) setMenu(false); });

// Education timeline
const scrub = document.getElementById('scrub');
const track = document.querySelector('.track');
const clips = document.querySelectorAll('.clip');
const details = document.querySelectorAll('[data-detail]');
let current = -1;

function update() {
  const pos = Number(scrub.value);
  track.style.setProperty('--pos', pos + '%');
  const index = pos < 20 ? 0 : pos < 60 ? 1 : 2;
  if (index === current) return;
  current = index;
  clips.forEach((c, i) => c.setAttribute('aria-pressed', i === index));
  details.forEach((d, i) => d.classList.toggle('on', i === index));
}
scrub.addEventListener('input', update);
clips.forEach((clip, i) => clip.addEventListener('click', () => {
  scrub.value = [10, 30, 90][i];
  update();
}));
update();

// Copy email
const status = document.getElementById('status');
document.getElementById('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('shresthashruti95@gmail.com');
    status.textContent = 'Email copied.';
  } catch {
    status.textContent = 'Could not copy. Select the email address above instead.';
  }
});
