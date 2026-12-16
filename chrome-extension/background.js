// Pomodoro de Aaron — service worker: estado, alarma, badge y notificaciones.
const DEFAULTS = { durationMin: 25, endsAt: null, remainingMs: 25 * 60000, running: false, doneToday: 0, doneDate: null };

async function getState() {
  const { state } = await chrome.storage.local.get('state');
  const s = { ...DEFAULTS, ...(state || {}) };
  const today = new Date().toDateString();
  if (s.doneDate !== today) { s.doneToday = 0; s.doneDate = today; }
  return s;
}
async function setState(s) { await chrome.storage.local.set({ state: s }); await paintBadge(s); }

function remaining(s) { return s.running ? Math.max(0, s.endsAt - Date.now()) : s.remainingMs; }

async function paintBadge(s) {
  if (s.running) {
    const mins = Math.ceil(remaining(s) / 60000);
    await chrome.action.setBadgeText({ text: String(mins) });
    await chrome.action.setBadgeBackgroundColor({ color: s.durationMin >= 25 ? '#e04030' : '#40a050' });
  } else {
    await chrome.action.setBadgeText({ text: '' });
  }
}

async function finish(s) {
  const wasFocus = s.durationMin >= 25;
  if (wasFocus) s.doneToday += 1;
  s.durationMin = wasFocus ? 5 : 25;
  s.running = false; s.endsAt = null; s.remainingMs = s.durationMin * 60000;
  await chrome.alarms.clear('pomodoro-end');
  await setState(s);
  chrome.notifications.create({
    type: 'basic', iconUrl: 'icons/icon128.png',
    title: wasFocus ? '🍅 Pomodoro completado' : '☕ Descanso terminado',
    message: wasFocus ? `A descansar 5 minutos. Hoy llevas ${s.doneToday}.` : 'A por el siguiente bloque de enfoque.'
  });
}

async function toggle() {
  const s = await getState();
  if (s.running) {
    s.remainingMs = remaining(s); s.running = false; s.endsAt = null;
    await chrome.alarms.clear('pomodoro-end');
  } else {
    if (s.remainingMs <= 0) s.remainingMs = s.durationMin * 60000;
    s.endsAt = Date.now() + s.remainingMs; s.running = true;
    await chrome.alarms.create('pomodoro-end', { when: s.endsAt });
    await chrome.alarms.create('pomodoro-badge', { periodInMinutes: 1 });
  }
  await setState(s);
  return s;
}

chrome.alarms.onAlarm.addListener(async (alarm) => {
  const s = await getState();
  if (alarm.name === 'pomodoro-end' && s.running) await finish(s);
  if (alarm.name === 'pomodoro-badge') {
    if (s.running && remaining(s) <= 0) await finish(s);
    else await paintBadge(s);
    if (!s.running) await chrome.alarms.clear('pomodoro-badge');
  }
});

chrome.commands.onCommand.addListener((cmd) => { if (cmd === 'toggle-timer') toggle(); });

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  (async () => {
    let s = await getState();
    if (msg.type === 'get') { /* solo lectura */ }
    else if (msg.type === 'toggle') s = await toggle();
    else if (msg.type === 'reset') {
      s.running = false; s.endsAt = null; s.remainingMs = s.durationMin * 60000;
      await chrome.alarms.clear('pomodoro-end'); await setState(s);
    } else if (msg.type === 'skip') { await finish(s); s = await getState(); }
    else if (msg.type === 'setDuration') {
      s.durationMin = msg.minutes; s.running = false; s.endsAt = null;
      s.remainingMs = s.durationMin * 60000;
      await chrome.alarms.clear('pomodoro-end'); await setState(s);
    }
    sendResponse(s);
  })();
  return true;
});
