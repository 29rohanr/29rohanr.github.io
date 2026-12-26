// Shared Arcade Audio, Universal Settings Bar (Volume, Color Theme, Character Color, Scanlines) & High Scores
window.Arcade = (() => {
  let ctx = null;
  let muted = localStorage.getItem('ba_muted') === '1';

  const DEFAULT_SETTINGS = {
    volume: 75,         // 0..100
    theme: 'neon',      // neon | sunset | matrix | ocean | lava
    playerColor: '#ef4444', // customizable hero/bird/car color!
    accentColor: '#38bdf8', // customizable pillar/UI accent!
    scanlines: false
  };

  function loadSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem('ba_settings_v1') || '{}');
      return { ...DEFAULT_SETTINGS, ...(saved && typeof saved === 'object' ? saved : {}) };
    } catch (_) { return { ...DEFAULT_SETTINGS }; }
  }

  let settings = loadSettings();

  function saveSettings() {
    try { localStorage.setItem('ba_settings_v1', JSON.stringify(settings)); } catch (_) {}
    applySettings();
    window.dispatchEvent(new CustomEvent('ba-settings-changed', { detail: { ...settings } }));
  }

  function applySettings() {
    document.body.setAttribute('data-ba-theme', settings.theme || 'neon');
    document.body.setAttribute('data-ba-scanlines', settings.scanlines ? '1' : '0');
    document.documentElement.style.setProperty('--cyan', settings.accentColor || '#38bdf8');
  }

  function getVolumeScale() {
    if (muted) return 0;
    return Math.max(0, Math.min(1, Number(settings.volume ?? 75) / 100));
  }

  function ensureCtx() {
    if (muted || settings.volume <= 0) return null;
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function beep(freq = 520, dur = 0.08, type = 'triangle', vol = 0.12) {
    try {
      const scale = getVolumeScale();
      if (scale <= 0) return;
      const c = ensureCtx();
      if (!c) return;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.value = freq;
      g.gain.setValueAtTime(Math.max(0.002, vol * scale), c.currentTime);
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

  function getSettings() { return { ...settings }; }

  function mountBar(title) {
    applySettings();
    const bar = document.createElement('header');
    bar.className = 'game-bar';
    bar.innerHTML = `
      <a href="../" class="back-btn">← Arcade</a>
      <div class="bar-title">${title}</div>
      <div class="bar-right">
        <button id="ba-settings-toggle" class="mute-btn" title="Customize Volume & Colors">⚙️ Settings</button>
        <button id="ba-mute" class="mute-btn" title="Toggle Sound">${muted ? '🔇' : '🔊'}</button>
      </div>
    `;

    const drawer = document.createElement('div');
    drawer.id = 'ba-settings-bar';
    drawer.className = 'ba-settings-bar';
    const HERO_COLORS = ['#ef4444', '#22c55e', '#fde047', '#38bdf8', '#a855f7', '#f45b84'];
    drawer.innerHTML = `
      <div class="ba-settings-inner">
        <div class="ba-set-group">
          <span class="ba-set-label">🔊 VOLUME</span>
          <input type="range" id="ba-vol-slider" class="ba-slider" min="0" max="100" value="${settings.volume}" />
          <span id="ba-vol-val" style="min-width:34px">${settings.volume}%</span>
        </div>

        <div class="ba-set-group">
          <span class="ba-set-label">🎨 THEME</span>
          <select id="ba-theme-sel" class="ba-select">
            <option value="neon"${settings.theme==='neon'?' selected':''}>🌌 Classic Neon</option>
            <option value="sunset"${settings.theme==='sunset'?' selected':''}>🌅 Retro Sunset</option>
            <option value="matrix"${settings.theme==='matrix'?' selected':''}>💚 Matrix Cyber</option>
            <option value="ocean"${settings.theme==='ocean'?' selected':''}>🌊 Deep Ocean</option>
            <option value="lava"${settings.theme==='lava'?' selected':''}>🔥 Lava Core</option>
          </select>
        </div>

        <div class="ba-set-group">
          <span class="ba-set-label">✨ HERO COLOR</span>
          ${HERO_COLORS.map(c => `<button type="button" class="ba-swatch${settings.playerColor===c?' active':''}" data-pcol="${c}" style="background:${c}" title="${c}"></button>`).join('')}
          <input type="color" id="ba-pcol-custom" value="${settings.playerColor}" title="Pick custom hero color" style="width:26px;height:24px;border:none;background:none;cursor:pointer" />
        </div>

        <div class="ba-set-group">
          <span class="ba-set-label">🌈 ACCENT</span>
          <input type="color" id="ba-acol-custom" value="${settings.accentColor}" title="Pick custom accent color" style="width:26px;height:24px;border:none;background:none;cursor:pointer" />
          <label style="display:inline-flex;align-items:center;gap:5px;cursor:pointer">
            <input type="checkbox" id="ba-scan-chk" ${settings.scanlines ? 'checked' : ''} />
            <span>CRT Scanlines</span>
          </label>
        </div>
      </div>
    `;

    document.body.prepend(drawer);
    document.body.prepend(bar);

    bar.querySelector('#ba-mute').addEventListener('click', (e) => {
      muted = !muted;
      localStorage.setItem('ba_muted', muted ? '1' : '0');
      e.target.textContent = muted ? '🔇' : '🔊';
      window.dispatchEvent(new CustomEvent('ba-settings-changed', { detail: { ...settings, muted } }));
    });

    bar.querySelector('#ba-settings-toggle').addEventListener('click', () => {
      drawer.classList.toggle('open');
      beep(540, 0.04);
    });

    const volEl = drawer.querySelector('#ba-vol-slider');
    const volVal = drawer.querySelector('#ba-vol-val');
    volEl.addEventListener('input', () => {
      settings.volume = Number(volEl.value);
      volVal.textContent = `${settings.volume}%`;
      if (settings.volume > 0 && muted) {
        muted = false;
        localStorage.setItem('ba_muted', '0');
        bar.querySelector('#ba-mute').textContent = '🔊';
      }
      saveSettings();
    });
    volEl.addEventListener('change', () => beep(620, 0.05));

    drawer.querySelector('#ba-theme-sel').addEventListener('change', (e) => {
      settings.theme = e.target.value;
      saveSettings();
      beep(580, 0.04);
    });

    drawer.querySelectorAll('.ba-swatch').forEach(sw => {
      sw.addEventListener('click', () => {
        settings.playerColor = sw.dataset.pcol;
        drawer.querySelector('#ba-pcol-custom').value = settings.playerColor;
        drawer.querySelectorAll('.ba-swatch').forEach(b => b.classList.remove('active'));
        sw.classList.add('active');
        saveSettings();
        beep(660, 0.04);
      });
    });

    drawer.querySelector('#ba-pcol-custom').addEventListener('input', (e) => {
      settings.playerColor = e.target.value;
      drawer.querySelectorAll('.ba-swatch').forEach(b => b.classList.remove('active'));
      saveSettings();
    });

    drawer.querySelector('#ba-acol-custom').addEventListener('input', (e) => {
      settings.accentColor = e.target.value;
      saveSettings();
    });

    drawer.querySelector('#ba-scan-chk').addEventListener('change', (e) => {
      settings.scanlines = e.target.checked;
      saveSettings();
    });
  }

  return { beep, sfxWin, sfxLose, sfxHit, saveBest, getBest, getSettings, getVolumeScale, mountBar };
})();
