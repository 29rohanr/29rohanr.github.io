// Shared Arcade Audio & High-Score Utilities
window.Arcade = (() => {
  let ctx = null;
  let muted = localStorage.getItem('ba_muted') === '1';

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function beep(freq = 520, dur = 0.08, type = 'triangle', vol = 0.12) {
    try {
      const c = ensureCtx();
      if (!c) return;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.value = freq;
      g.gain.setValueAtTime(vol, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
      o.connect(g); g.connect(c.destination);
      o.start(); o.stop(c.currentTime + dur);
    } catch (_) {}
  }

  function sfxWin() { beep(523, 0.09); setTimeout(() => beep(659, 0.09), 90); setTimeout(() => beep(784, 0.16), 180); }
  function sfxLose() { beep(260, 0.12, 'sawtooth', 0.1); setTimeout(() => beep(180, 0.22, 'sawtooth', 0.1), 110); }
  function sfxHit() { beep(720, 0.06, 'square', 0.08); }

  function saveBest(gameId, numericVal, displayVal, lowerIsBetter = false) {
    try {
      const numKey = 'ba_best_num_' + gameId;
      const dispKey = 'ba_best_' + gameId;
      const prev = localStorage.getItem(numKey);
      const isBetter = prev === null || (lowerIsBetter ? numericVal < Number(prev) : numericVal > Number(prev));
      if (isBetter) {
        localStorage.setItem(numKey, String(numericVal));
        localStorage.setItem(dispKey, String(displayVal ?? numericVal));
        return true;
      }
    } catch (_) {}
    return false;
  }

  function getBest(gameId, fallback = '—') {
    try { return localStorage.getItem('ba_best_' + gameId) || fallback; } catch (_) { return fallback; }
  }

  function mountBar(title) {
    const bar = document.createElement('header');
    bar.className = 'game-bar';
    bar.innerHTML = `
      <a href="../" class="back-btn">← Arcade</a>
      <div class="bar-title">${title}</div>
      <div class="bar-right">
        <button id="ba-mute" class="mute-btn" title="Toggle Sound">${muted ? '🔇' : '🔊'}</button>
      </div>
    `;
    document.body.prepend(bar);
    bar.querySelector('#ba-mute').addEventListener('click', (e) => {
      muted = !muted;
      localStorage.setItem('ba_muted', muted ? '1' : '0');
      e.target.textContent = muted ? '🔇' : '🔊';
    });
  }

  return { beep, sfxWin, sfxLose, sfxHit, saveBest, getBest, mountBar };
})();
