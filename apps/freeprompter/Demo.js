const $ = selector => document.querySelector(selector);
const lines = $('#lines');
const speed = $('#speed');
const dialog = $('dialog');
let script = "Before you hit record,\ntake a breath.\nLook into the lens.\nImagine you’re talking\nto one good friend.\nLet the words come to you.\nPause when you need to.\nYou’ve got this.";
let words, index, timer, current;
function render() {
  lines.replaceChildren();
  for (const line of script.trim().split(/\n+/)) {
    const tokens = line.trim().match(/\S+/g) || [];
    while (tokens.length) {
      const row = document.createElement('div');
      for (const token of tokens.splice(0, 6)) {
        const span = document.createElement('span');
        span.textContent = token;
        row.append(span, ' ');
      }
      lines.append(row);
    }
  }
  words = lines.querySelectorAll('span');
  index = 0;
  highlight();
}
function highlight() {
  current?.classList.remove('spoken');
  current?.parentNode.classList.remove('active');
  current = words[index];
  current.classList.add('spoken');
  const row = current.parentNode;
  row.classList.add('active');
  lines.style.transform = 'translateY(-' + (current.offsetTop + current.offsetHeight / 2) + 'px)';
}
function playback(playing) {
  clearInterval(timer);
  timer = null;
  if (playing) {
    if (index === words.length - 1) { index = 0; highlight(); }
    timer = setInterval(() => {
      if (index === words.length - 1) return playback(false);
      index++;
      highlight();
    }, 60000 / speed.value);
  }
  $('#play').setAttribute('aria-label', playing ? 'Pause script' : 'Play script');
  $('#play path').setAttribute('d', playing ? 'M5 3H10V21H5ZM14 3H19V21H14Z' : 'M6 3L21 12 6 21Z');
}
$('#play').onclick = () => playback(!timer);
$('#try').onclick = () => {
  $('#demo').scrollIntoView({block:'center'});
  $('#play').focus({preventScroll:true});
  playback(true);
};
$('#reset').onclick = () => { playback(false); index = 0; highlight(); };
speed.oninput = () => {
  $('#rate').value = speed.value + ' WPM';
  if (timer) playback(true);
};
$('#size').onclick = () => {
  lines.style.fontSize = ({25:30,30:20,20:25})[parseInt(getComputedStyle(lines).fontSize)] + 'px';
  highlight();
};
$('#edit').onclick = () => {
  playback(false);
  $('textarea').value = script;
  dialog.showModal();
  $('textarea').select();
};
$('#cancel').onclick = () => dialog.close();
$('textarea').oninput = event => event.target.setCustomValidity('');
$('form').onsubmit = event => {
  event.preventDefault();
  script = $('textarea').value.trim();
  if (!script) {
    $('textarea').setCustomValidity('Enter a few words to start.');
    $('textarea').reportValidity();
    return;
  }
  render();
  dialog.close();
};
window.addEventListener('resize', highlight);
lines.classList.add('initial');
render();
index = 7;
highlight();
requestAnimationFrame(() => requestAnimationFrame(() => lines.classList.remove('initial')));
