const MODES = { 25: 'Enfoque · 25 min', 50: 'Enfoque · 50 min', 5: 'Descanso · 5 min', 15: 'Descanso · 15 min' };
let state = null;
const $ = id => document.getElementById(id);
const remaining = () => state.running ? Math.max(0, state.endsAt - Date.now()) : state.remainingMs;
const fmt = ms => { const s = Math.ceil(ms / 1000); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };

function render() {
  if (!state) return;
  const r = remaining(), total = state.durationMin * 60000;
  $('time').textContent = fmt(r);
  $('mode').textContent = MODES[state.durationMin] || state.durationMin + ' min';
  $('fill').style.width = (total ? (total - r) / total * 100 : 0) + '%';
  $('fill').style.background = state.durationMin >= 25 ? '#e04030' : '#40a050';
  $('toggle').textContent = state.running ? 'Pausar' : 'Empezar';
  $('count').textContent = 'Pomodoros hoy: ' + state.doneToday;
}
async function send(type, extra = {}) {
  state = await chrome.runtime.sendMessage({ type, ...extra });
  render();
}
$('toggle').onclick = () => send('toggle');
$('reset').onclick = () => send('reset');
$('skip').onclick = () => send('skip');
document.querySelectorAll('[data-min]').forEach(b => b.onclick = () => send('setDuration', { minutes: +b.dataset.min }));
send('get');
setInterval(render, 250);
