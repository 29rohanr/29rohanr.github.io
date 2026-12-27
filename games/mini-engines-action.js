// Action, Canvas, Sports & Nostalgic Mini-Game Engines for Brillion Arcade
window.MINI_ENGINES_ACTION = (() => {
  const E = {};

  function drawOverlay(ctx, cv, title, sub, accent = '#fde047') {
    ctx.fillStyle = 'rgba(5,11,22,0.84)';
    ctx.fillRect(cv.width/2 - 170, cv.height/2 - 62, 340, 124);
    ctx.strokeStyle = accent; ctx.lineWidth = 2;
    ctx.strokeRect(cv.width/2 - 170, cv.height/2 - 62, 340, 124);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 22px monospace'; ctx.textAlign = 'center';
    ctx.fillText(title, cv.width/2, cv.height/2 - 14);
    ctx.fillStyle = accent; ctx.font = 'bold 13px monospace';
    ctx.fillText(sub, cv.width/2, cv.height/2 + 24);
  }

  // 1. CATCHER (Star Catcher, Pizza, Diamonds, Apples, Sushi)
  E.catcher = (api, cfg) => {
    const { cv, ctx } = api.makeCanvas(540, 360);
    let px = 270, pw = 76, score = 0, lives = 3, over = false, items = [], keys = {};
    api.setHint('← / → or Move Mouse/Touch to catch goodies & dodge hazards!');
    api.addKey(e => { if (['ArrowLeft','ArrowRight','a','d'].includes(e.key)) { e.preventDefault(); keys[e.key] = true; } });
    api.addKeyUp(e => { keys[e.key] = false; });
    cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); px = (e.clientX - r.left) * (cv.width / r.width); });
    api.raf(() => {
      ctx.fillStyle = '#070f20'; ctx.fillRect(0, 0, cv.width, cv.height);
      if (!over) {
        if (keys.ArrowLeft || keys.a) px -= 6.5;
        if (keys.ArrowRight || keys.d) px += 6.5;
        px = Math.max(pw/2, Math.min(cv.width - pw/2, px));
        if (Math.random() < 0.035 + Math.min(0.03, score * 0.0002)) {
          const r = Math.random();
          const kind = r < 0.24 ? 'bad' : (r < 0.38 ? 'bonus' : 'good');
          items.push({ x: 24 + Math.random() * (cv.width - 48), y: -18, vy: (cfg.spd || 3.2) + Math.random() * 1.8 + score * 0.005, kind });
        }
        for (let i = items.length - 1; i >= 0; i--) {
          const it = items[i]; it.y += it.vy;
          if (it.y > cv.height - 46 && it.y < cv.height - 16 && Math.abs(it.x - px) < pw/2 + 12) {
            if (it.kind === 'bad') {
              lives--; Arcade.sfxLose();
              if (lives <= 0) { over = true; api.save(score, score + ' pts'); }
            } else {
              score += it.kind === 'bonus' ? 30 : 10; Arcade.beep(it.kind === 'bonus' ? 880 : 620, 0.05);
            }
            items.splice(i, 1); continue;
          }
          if (it.y > cv.height + 24) items.splice(i, 1);
        }
      }
      ctx.fillStyle = cfg.col || '#38bdf8';
      ctx.beginPath(); ctx.roundRect(px - pw/2, cv.height - 34, pw, 16, 8); ctx.fill();
      ctx.font = '24px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      items.forEach(it => ctx.fillText(it.kind === 'bad' ? cfg.bad : (it.kind === 'bonus' ? cfg.bonus : cfg.good), it.x, it.y));
      api.setScore(`SCORE: ${score}`); api.setInfo('❤️'.repeat(Math.max(0, lives)) || '💀');
      if (over) drawOverlay(ctx, cv, `GAME OVER · ${score}`, 'CLICK RESTART TO PLAY AGAIN', cfg.col);
    });
  };

  // 2. 360° DODGER (Asteroid, Laser, Shark, Volcano, Ghost)
  E.dodger = (api, cfg) => {
    const { cv, ctx } = api.makeCanvas(540, 360);
    let px = 270, py = 180, score = 0, over = false, haz = [], keys = {}, ticks = 0;
    api.setHint('Arrow Keys / WASD or Drag Mouse to survive the storm!');
    api.addKey(e => { if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','a','s','d'].includes(e.key)) { e.preventDefault(); keys[e.key] = true; } });
    api.addKeyUp(e => { keys[e.key] = false; });
    cv.addEventListener('pointermove', e => { if (e.buttons || e.pointerType === 'touch') { const r = cv.getBoundingClientRect(); px = (e.clientX - r.left) * (cv.width / r.width); py = (e.clientY - r.top) * (cv.height / r.height); } });
    api.raf(() => {
      ctx.fillStyle = cfg.bg || '#060c1a'; ctx.fillRect(0, 0, cv.width, cv.height);
      if (!over) {
        ticks++;
        if (ticks % 6 === 0) score++;
        if (keys.ArrowLeft || keys.a) px -= 4.6;
        if (keys.ArrowRight || keys.d) px += 4.6;
        if (keys.ArrowUp || keys.w) py -= 4.6;
        if (keys.ArrowDown || keys.s) py += 4.6;
        px = Math.max(18, Math.min(cv.width - 18, px));
        py = Math.max(18, Math.min(cv.height - 18, py));
        if (Math.random() < (cfg.rate || 0.055) + Math.min(0.04, score * 0.00015)) {
          const edge = Math.floor(Math.random() * 4);
          let x = 0, y = 0, vx = 0, vy = 0, sp = 2.4 + Math.random() * 2.2;
          if (edge === 0) { x = Math.random()*cv.width; y = -16; vy = sp; vx = (Math.random()-0.5)*2; }
          else if (edge === 1) { x = Math.random()*cv.width; y = cv.height+16; vy = -sp; vx = (Math.random()-0.5)*2; }
          else if (edge === 2) { x = -16; y = Math.random()*cv.height; vx = sp; vy = (Math.random()-0.5)*2; }
          else { x = cv.width+16; y = Math.random()*cv.height; vx = -sp; vy = (Math.random()-0.5)*2; }
          haz.push({ x, y, vx, vy });
        }
        for (let i = haz.length - 1; i >= 0; i--) {
          const h = haz[i]; h.x += h.vx; h.y += h.vy;
          if (Math.hypot(h.x - px, h.y - py) < 22) {
            over = true; Arcade.sfxLose(); api.save(score, score + ' pts'); break;
          }
          if (h.x < -40 || h.x > cv.width + 40 || h.y < -40 || h.y > cv.height + 40) haz.splice(i, 1);
        }
      }
      ctx.font = '26px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(cfg.hero || '🚀', px, py);
      ctx.font = '22px sans-serif';
      haz.forEach(h => ctx.fillText(cfg.haz || '☄️', h.x, h.y));
      api.setScore(`SURVIVE: ${score}`); api.setInfo(`HAZARDS: ${haz.length}`);
      if (over) drawOverlay(ctx, cv, `CRASHED! · ${score}`, 'CLICK RESTART TO TRY AGAIN', cfg.col);
    });
  };

  // 3. AIM / TARGET FRENZY (Archery, Balloon, UFO, Bubble, Fruit, Tank, Zombie)
  E.aim = (api, cfg) => {
    const { cv, ctx } = api.makeCanvas(540, 360);
    let score = 0, left = cfg.secs || 30, over = false, targets = [];
    const spawn = () => {
      const bad = Math.random() < 0.2;
      targets.push({
        x: 40 + Math.random() * (cv.width - 80),
        y: 40 + Math.random() * (cv.height - 80),
        vx: (Math.random() - 0.5) * 3.4,
        vy: (Math.random() - 0.5) * 3.4,
        bad, ttl: 130 + Math.random() * 70
      });
    };
    for (let i = 0; i < 4; i++) spawn();
    api.setHint(`Click / Tap ${cfg.icon} fast (+10) · Avoid ${cfg.bad} (-15)!`);
    api.setInterval(() => {
      if (over) return;
      left--;
      if (left <= 0) { over = true; Arcade.sfxWin(); api.save(score, score + ' pts'); }
    }, 1000);
    cv.addEventListener('pointerdown', e => {
      if (over) return;
      const r = cv.getBoundingClientRect();
      const mx = (e.clientX - r.left) * (cv.width / r.width);
      const my = (e.clientY - r.top) * (cv.height / r.height);
      for (let i = targets.length - 1; i >= 0; i--) {
        const t = targets[i];
        if (Math.hypot(t.x - mx, t.y - my) < (cfg.sz || 48) * 0.62) {
          if (t.bad) { score = Math.max(0, score - 15); Arcade.sfxLose(); }
          else { score += 10; Arcade.beep(760, 0.05); }
          targets.splice(i, 1); spawn(); break;
        }
      }
    });
    api.raf(() => {
      ctx.fillStyle = '#071022'; ctx.fillRect(0, 0, cv.width, cv.height);
      if (!over) {
        if (targets.length < 5 && Math.random() < 0.05) spawn();
        for (let i = targets.length - 1; i >= 0; i--) {
          const t = targets[i];
          t.x += t.vx; t.y += t.vy; t.ttl--;
          if (t.x < 28 || t.x > cv.width - 28) t.vx *= -1;
          if (t.y < 28 || t.y > cv.height - 28) t.vy *= -1;
          if (t.ttl <= 0) { targets.splice(i, 1); spawn(); }
        }
      }
      ctx.font = `${Math.round((cfg.sz || 48) * 0.72)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      targets.forEach(t => ctx.fillText(t.bad ? cfg.bad : cfg.icon, t.x, t.y));
      api.setScore(`SCORE: ${score}`); api.setInfo(`⏱️ ${left}s`);
      if (over) drawOverlay(ctx, cv, `TIME UP! · ${score} PTS`, 'CLICK RESTART TO BEAT YOUR BEST', cfg.col);
    });
  };

  // 4. ENDLESS JUMPER (Moon Hop, Cyber Hurdles, Skatepark Ollie)
  E.jumper = (api, cfg) => {
    const { cv, ctx } = api.makeCanvas(540, 320);
    const groundY = 264;
    let py = groundY, vy = 0, jumps = 2, score = 0, over = false, obs = [], spd = cfg.spd || 4.8, tick = 0;
    const doJump = () => { if (!over && jumps > 0) { vy = cfg.jump || -10.5; jumps--; Arcade.beep(580, 0.07); } };
    api.setHint('SPACE / ↑ / Click to Jump (Double Jump supported!)');
    api.addKey(e => { if (!e.repeat && (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'w')) { e.preventDefault(); doJump(); } });
    cv.addEventListener('pointerdown', doJump);
    api.raf(() => {
      ctx.fillStyle = cfg.bg || '#071426'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = cfg.col || '#38bdf8'; ctx.fillRect(0, groundY + 18, cv.width, 4);
      if (!over) {
        tick++; if (tick % 5 === 0) score++;
        spd = (cfg.spd || 4.8) + Math.min(4.5, score * 0.008);
        vy += cfg.grav || 0.48; py += vy;
        if (py >= groundY) { py = groundY; vy = 0; jumps = 2; }
        if (tick % Math.max(42, 86 - Math.floor(score / 15)) === 0) obs.push({ x: cv.width + 24 });
        for (let i = obs.length - 1; i >= 0; i--) {
          obs[i].x -= spd;
          if (Math.abs(obs[i].x - 86) < 22 && Math.abs(py - groundY) < 26) {
            over = true; Arcade.sfxLose(); api.save(score, score + ' m');
          }
          if (obs[i].x < -30) obs.splice(i, 1);
        }
      }
      ctx.font = '32px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(cfg.hero || '🏃', 86, py);
      ctx.font = '28px sans-serif';
      obs.forEach(o => ctx.fillText(cfg.obs || '🚧', o.x, groundY + 2));
      api.setScore(`DIST: ${score}m`); api.setInfo(`SPEED: ${spd.toFixed(1)}x`);
      if (over) drawOverlay(ctx, cv, `WIPED OUT · ${score}m`, 'CLICK RESTART TO RUN AGAIN', cfg.col);
    });
  };

  // 5. FLAPPY / SUBMARINE / JETPACK CAVE
  E.flappy = (api, cfg) => {
    const { cv, ctx } = api.makeCanvas(540, 360);
    let y = 180, vy = 0, score = 0, over = false, pipes = [], tick = 0;
    const flap = () => { if (!over) { vy = -6.6; Arcade.beep(520, 0.05); } };
    api.setHint('SPACE / ↑ / Click to thrust upward through the gates!');
    api.addKey(e => { if (e.code === 'Space' || e.key === 'ArrowUp') { e.preventDefault(); flap(); } });
    cv.addEventListener('pointerdown', flap);
    api.raf(() => {
      ctx.fillStyle = cfg.bg || '#041e2e'; ctx.fillRect(0, 0, cv.width, cv.height);
      if (!over) {
        tick++; vy += 0.34; y += vy;
        if (y < 14 || y > cv.height - 14) { over = true; Arcade.sfxLose(); api.save(score, score + ' pts'); }
        if (tick % 92 === 0) pipes.push({ x: cv.width + 20, gy: 75 + Math.random() * (cv.height - 190), scored: false });
        for (let i = pipes.length - 1; i >= 0; i--) {
          const p = pipes[i]; p.x -= cfg.spd || 2.8;
          if (!p.scored && p.x < 90) { p.scored = true; score++; Arcade.beep(820, 0.05); }
          if (Math.abs(p.x - 90) < 28 && (y < p.gy || y > p.gy + (cfg.gap || 124))) {
            over = true; Arcade.sfxLose(); api.save(score, score + ' pts');
          }
          if (p.x < -50) pipes.splice(i, 1);
        }
      }
      ctx.fillStyle = cfg.col || '#06b6d4';
      pipes.forEach(p => {
        ctx.fillRect(p.x - 22, 0, 44, p.gy);
        ctx.fillRect(p.x - 22, p.gy + (cfg.gap || 124), 44, cv.height);
      });
      ctx.font = '28px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(cfg.hero || '🚤', 90, y);
      api.setScore(`GATES: ${score}`); api.setInfo('TAP TO THRUST');
      if (over) drawOverlay(ctx, cv, `CRASHED! · ${score}`, 'CLICK RESTART TO FLY AGAIN', cfg.col);
    });
  };

  // 6. TOWER STACKER
  E.stacker = (api, cfg) => {
    const { cv, ctx } = api.makeCanvas(420, 380);
    let stack = [{ x: 130, w: 160, y: 344, c: '#38bdf8' }];
    let cur = { x: 40, w: 160, y: 318, vx: cfg.speed || 3.2 };
    let score = 0, over = false;
    const COLS = ['#38bdf8','#4ade80','#fde047','#fb923c','#f45b84','#a855f7'];
    const drop = () => {
      if (over) return;
      const top = stack[stack.length - 1];
      const left = Math.max(cur.x, top.x), right = Math.min(cur.x + cur.w, top.x + top.w);
      const ov = right - left;
      if (ov <= 4) { over = true; Arcade.sfxLose(); api.save(score, score + ' floors'); return; }
      const perfect = Math.abs(cur.x - top.x) < 6;
      const nw = perfect ? top.w : ov, nx = perfect ? top.x : left;
      score++; Arcade.beep(perfect ? 880 : 560, 0.07);
      stack.push({ x: nx, w: nw, y: cur.y, c: COLS[score % COLS.length] });
      if (stack.length > 10) { stack.shift(); stack.forEach(b => b.y += 26); }
      cur = { x: 10, w: nw, y: stack[stack.length - 1].y - 26, vx: (cfg.speed || 3.2) + Math.min(4.2, score * 0.16) };
    };
    api.setHint('SPACE / Click to drop the sliding block right on top!');
    api.addKey(e => { if (!e.repeat && e.code === 'Space') { e.preventDefault(); drop(); } });
    cv.addEventListener('pointerdown', drop);
    api.raf(() => {
      ctx.fillStyle = '#070f20'; ctx.fillRect(0, 0, cv.width, cv.height);
      if (!over) {
        cur.x += cur.vx;
        if (cur.x < 6 || cur.x + cur.w > cv.width - 6) cur.vx *= -1;
      }
      stack.forEach(b => { ctx.fillStyle = b.c; ctx.fillRect(b.x, b.y, b.w, 22); });
      if (!over) { ctx.fillStyle = '#fff'; ctx.fillRect(cur.x, cur.y, cur.w, 22); }
      api.setScore(`FLOORS: ${score}`); api.setInfo('STACK HIGH!');
      if (over) drawOverlay(ctx, cv, `TOWER FELL · ${score}`, 'CLICK RESTART TO STACK AGAIN', '#38bdf8');
    });
  };

  // 7. 3-LANE RACER (Highway Dash, Moto GP, Boat Race)
  E.lane_racer = (api, cfg) => {
    const { cv, ctx } = api.makeCanvas(360, 380);
    const lanes = [80, 180, 280];
    let lane = 1, vx = 180, score = 0, over = false, cars = [], tick = 0;
    const go = (d) => { if (!over) { lane = Math.max(0, Math.min(2, lane + d)); Arcade.beep(480, 0.04); } };
    api.setHint('← / → or A / D or Click Left/Right side to switch lanes!');
    api.addKey(e => {
      if (e.key === 'ArrowLeft' || e.key === 'a') { e.preventDefault(); go(-1); }
      if (e.key === 'ArrowRight' || e.key === 'd') { e.preventDefault(); go(1); }
    });
    cv.addEventListener('pointerdown', e => { const r = cv.getBoundingClientRect(); go(((e.clientX - r.left) < r.width / 2) ? -1 : 1); });
    api.raf(() => {
      ctx.fillStyle = '#0b1224'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.setLineDash([14, 14]);
      ctx.beginPath(); ctx.moveTo(130, 0); ctx.lineTo(130, cv.height); ctx.moveTo(230, 0); ctx.lineTo(230, cv.height); ctx.stroke();
      ctx.setLineDash([]);
      if (!over) {
        tick++; if (tick % 6 === 0) score++;
        vx += (lanes[lane] - vx) * 0.25;
        if (tick % Math.max(24, 52 - Math.floor(score / 25)) === 0) {
          cars.push({ lane: Math.floor(Math.random() * 3), y: -30, sp: (cfg.spd || 5) + Math.min(4, score * 0.01) });
        }
        for (let i = cars.length - 1; i >= 0; i--) {
          cars[i].y += cars[i].sp;
          if (Math.abs(lanes[cars[i].lane] - vx) < 34 && Math.abs(cars[i].y - 315) < 34) {
            over = true; Arcade.sfxLose(); api.save(score, score + ' pts');
          }
          if (cars[i].y > cv.height + 40) cars.splice(i, 1);
        }
      }
      ctx.font = '34px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(cfg.hero || '🚗', vx, 315);
      cars.forEach(c => ctx.fillText(cfg.obs || '🚚', lanes[c.lane], c.y));
      api.setScore(`SCORE: ${score}`); api.setInfo('3-LANE TURBO');
      if (over) drawOverlay(ctx, cv, `CRASHED! · ${score}`, 'CLICK RESTART TO RACE AGAIN', cfg.col);
    });
  };

  // 8. GRAVITY SWITCHER
  E.gravflip = (api) => {
    const { cv, ctx } = api.makeCanvas(540, 300);
    let y = 240, dir = 1, score = 0, over = false, spikes = [], tick = 0;
    const flip = () => { if (!over) { dir *= -1; Arcade.beep(dir > 0 ? 440 : 720, 0.05); } };
    api.setHint('SPACE / Click to flip gravity between Floor & Ceiling!');
    api.addKey(e => { if (!e.repeat && (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); flip(); } });
    cv.addEventListener('pointerdown', flip);
    api.raf(() => {
      ctx.fillStyle = '#0a071d'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = '#a855f7'; ctx.fillRect(0, 22, cv.width, 6); ctx.fillRect(0, 272, cv.width, 6);
      if (!over) {
        tick++; if (tick % 5 === 0) score++;
        y = Math.max(44, Math.min(254, y + dir * 7.5));
        if (tick % 44 === 0) spikes.push({ x: cv.width + 20, top: Math.random() < 0.5 });
        for (let i = spikes.length - 1; i >= 0; i--) {
          spikes[i].x -= 5.2 + Math.min(3.5, score * 0.008);
          const sy = spikes[i].top ? 42 : 256;
          if (Math.abs(spikes[i].x - 95) < 22 && Math.abs(y - sy) < 24) { over = true; Arcade.sfxLose(); api.save(score, score + ' pts'); }
          if (spikes[i].x < -30) spikes.splice(i, 1);
        }
      }
      ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(95, y, 14, 0, Math.PI * 2); ctx.fill();
      ctx.font = '24px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      spikes.forEach(s => ctx.fillText('🔺', s.x, s.top ? 44 : 256));
      api.setScore(`SCORE: ${score}`); api.setInfo('FLIP GRAVITY!');
      if (over) drawOverlay(ctx, cv, `HIT SPIKE · ${score}`, 'CLICK RESTART TO FLIP AGAIN', '#a855f7');
    });
  };

  // 9. ORBIT JUMPER
  E.orbit = (api) => {
    const { cv, ctx } = api.makeCanvas(420, 380);
    let ang = 0, ring = 0, score = 0, over = false, rocks = [], tick = 0;
    const rads = [88, 138];
    const toggle = () => { if (!over) { ring = 1 - ring; Arcade.beep(ring ? 700 : 480, 0.05); } };
    api.setHint('SPACE / Click to switch between Inner & Outer Orbits!');
    api.addKey(e => { if (!e.repeat && e.code === 'Space') { e.preventDefault(); toggle(); } });
    cv.addEventListener('pointerdown', toggle);
    api.raf(() => {
      ctx.fillStyle = '#060918'; ctx.fillRect(0, 0, cv.width, cv.height);
      const cx = 210, cy = 190;
      ctx.strokeStyle = 'rgba(253,224,71,0.22)'; ctx.lineWidth = 2;
      rads.forEach(r => { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); });
      ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(cx, cy, 34, 0, Math.PI * 2); ctx.fill();
      if (!over) {
        tick++; ang += 0.042; if (tick % 8 === 0) score++;
        if (tick % 62 === 0) rocks.push({ a: ang + Math.PI, ring: Math.random() < 0.5 ? 0 : 1, sp: -0.022 - Math.random() * 0.015 });
        const px = cx + Math.cos(ang) * rads[ring], py = cy + Math.sin(ang) * rads[ring];
        for (let i = rocks.length - 1; i >= 0; i--) {
          rocks[i].a += rocks[i].sp;
          const rx = cx + Math.cos(rocks[i].a) * rads[rocks[i].ring], ry = cy + Math.sin(rocks[i].a) * rads[rocks[i].ring];
          if (Math.hypot(rx - px, ry - py) < 20) { over = true; Arcade.sfxLose(); api.save(score, score + ' pts'); }
        }
        if (rocks.length > 7) rocks.shift();
      }
      const px = cx + Math.cos(ang) * rads[ring], py = cy + Math.sin(ang) * rads[ring];
      ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(px, py, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ef4444';
      rocks.forEach(r => { ctx.beginPath(); ctx.arc(cx + Math.cos(r.a) * rads[r.ring], cy + Math.sin(r.a) * rads[r.ring], 10, 0, Math.PI * 2); ctx.fill(); });
      api.setScore(`ORBITS: ${score}`); api.setInfo('SWITCH RINGS');
      if (over) drawOverlay(ctx, cv, `COLLISION · ${score}`, 'CLICK RESTART TO ORBIT AGAIN', '#fde047');
    });
  };

  // 10. PENALTY KICK / HOOPS / HOME RUN / ONE-PUTT (Sports Timing Suite)
  E.penalty = (api) => {
    const { cv, ctx } = api.makeCanvas(500, 340);
    let score = 0, misses = 0, aimX = 250, aimV = 5.5, gkX = 250, gkV = 3.2, ball = null, over = false;
    const shoot = () => {
      if (over || ball) return;
      ball = { x: 250, y: 295, tx: aimX, ty: 112, t: 0 };
      Arcade.beep(480, 0.06);
    };
    api.setHint('SPACE / Click to kick when the aim arrow avoids the goalkeeper!');
    api.addKey(e => { if (!e.repeat && e.code === 'Space') { e.preventDefault(); shoot(); } });
    cv.addEventListener('pointerdown', shoot);
    api.raf(() => {
      ctx.fillStyle = '#0b3d1e'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.strokeRect(110, 60, 280, 95);
      if (!over) {
        aimX += aimV; if (aimX < 124 || aimX > 376) aimV *= -1;
        gkX += gkV; if (gkX < 140 || gkX > 360) gkV *= -1;
        if (ball) {
          ball.t += 0.08;
          const bx = ball.x + (ball.tx - ball.x) * ball.t, by = ball.y + (ball.ty - ball.y) * ball.t;
          ctx.font = '26px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('⚽', bx, by);
          if (ball.t >= 1) {
            if (Math.abs(ball.tx - gkX) < 38) { misses++; Arcade.sfxLose(); if (misses >= 3) { over = true; api.save(score, score + ' goals'); } }
            else { score++; gkV = Math.sign(gkV) * Math.min(7.5, Math.abs(gkV) + 0.35); Arcade.sfxWin(); }
            ball = null;
          }
        }
      }
      ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(aimX, 112, 8, 0, Math.PI * 2); ctx.fill();
      ctx.font = '34px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('🧤', gkX, 116);
      if (!ball) ctx.fillText('⚽', 250, 295);
      api.setScore(`GOALS: ${score}`); api.setInfo('❤️'.repeat(Math.max(0, 3 - misses)) || '💀');
      if (over) drawOverlay(ctx, cv, `FINAL · ${score} GOALS`, 'CLICK RESTART FOR REMATCH', '#22c55e');
    });
  };

  E.hoops = (api) => {
    const { cv, ctx } = api.makeCanvas(480, 360);
    let score = 0, misses = 0, meter = 0, mDir = 1, shot = null, over = false;
    const shoot = () => {
      if (over || shot) return;
      const ok = meter >= 42 && meter <= 58;
      shot = { t: 0, ok }; Arcade.beep(520, 0.06);
    };
    api.setHint('SPACE / Click when the power needle hits the GREEN sweet spot!');
    api.addKey(e => { if (!e.repeat && e.code === 'Space') { e.preventDefault(); shoot(); } });
    cv.addEventListener('pointerdown', shoot);
    api.raf(() => {
      ctx.fillStyle = '#18102b'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = '#e2e8f0'; ctx.fillRect(360, 75, 12, 74);
      ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(318, 122); ctx.lineTo(360, 122); ctx.stroke();
      // Power bar
      ctx.fillStyle = '#1e293b'; ctx.fillRect(90, 315, 300, 20);
      ctx.fillStyle = '#22c55e'; ctx.fillRect(90 + 300*0.42, 315, 300*0.16, 20);
      ctx.fillStyle = '#fde047'; ctx.fillRect(90 + meter * 3 - 3, 310, 6, 30);
      if (!over) {
        if (!shot) { meter += mDir * (2.1 + Math.min(2.6, score * 0.18)); if (meter >= 100 || meter <= 0) mDir *= -1; }
        else {
          shot.t += 0.05;
          const bx = 110 + (340 - 110) * shot.t;
          const by = 260 - Math.sin(shot.t * Math.PI) * 195 + (shot.ok ? 0 : 45 * shot.t);
          ctx.font = '28px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🏀', bx, by);
          if (shot.t >= 1) {
            if (shot.ok) { score += 3; Arcade.sfxWin(); }
            else { misses++; Arcade.sfxLose(); if (misses >= 3) { over = true; api.save(score, score + ' pts'); } }
            shot = null;
          }
        }
      }
      if (!shot) { ctx.font = '28px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🏀', 110, 260); }
      api.setScore(`POINTS: ${score}`); api.setInfo('🏀'.repeat(Math.max(0, 3 - misses)) || '💀');
      if (over) drawOverlay(ctx, cv, `FINAL · ${score} PTS`, 'CLICK RESTART TO SHOOT AGAIN', '#fb923c');
    });
  };

  E.homerun = (api) => {
    const { cv, ctx } = api.makeCanvas(520, 340);
    let score = 0, outs = 0, bx = 480, bsp = 6, swung = false, over = false, msg = 'WAIT FOR THE PITCH...';
    const nextPitch = () => { bx = 490; bsp = 5.5 + Math.random() * 4.5 + Math.min(3, score * 0.15); swung = false; };
    const swing = () => {
      if (over || swung) return;
      swung = true;
      const dist = Math.abs(bx - 110);
      if (dist < 26) { score += 4; msg = '💥 MONSTER HOME RUN! (+4)'; Arcade.sfxWin(); }
      else if (dist < 52) { score += 1; msg = '⚾ BASE HIT! (+1)'; Arcade.beep(660, 0.06); }
      else { outs++; msg = '❌ STRIKE OUT!'; Arcade.sfxLose(); if (outs >= 3) { over = true; api.save(score, score + ' runs'); } }
      if (!over) api.setTimeout(nextPitch, 700);
    };
    api.setHint('SPACE / Click to swing right as the baseball crosses the home plate zone!');
    api.addKey(e => { if (!e.repeat && e.code === 'Space') { e.preventDefault(); swing(); } });
    cv.addEventListener('pointerdown', swing);
    api.raf(() => {
      ctx.fillStyle = '#0c2b18'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = 'rgba(253,224,71,0.22)'; ctx.fillRect(86, 130, 48, 80);
      ctx.strokeStyle = '#fde047'; ctx.strokeRect(86, 130, 48, 80);
      if (!over && !swung) {
        bx -= bsp;
        if (bx < 40) { outs++; msg = '❌ CALLED STRIKE!'; Arcade.sfxLose(); if (outs >= 3) { over = true; api.save(score, score + ' runs'); } else nextPitch(); }
      }
      ctx.font = '32px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('🏏', 76, 172);
      ctx.font = '24px sans-serif'; ctx.fillText('⚾', bx, 170);
      ctx.fillStyle = '#fde047'; ctx.font = 'bold 14px monospace'; ctx.fillText(msg, 260, 44);
      api.setScore(`RUNS: ${score}`); api.setInfo(`OUTS: ${outs}/3`);
      if (over) drawOverlay(ctx, cv, `GAME OVER · ${score} RUNS`, 'CLICK RESTART TO BAT AGAIN', '#ef4444');
    });
  };

  E.putt = (api) => {
    const { cv, ctx } = api.makeCanvas(500, 340);
    let score = 0, misses = 0, cupX = 250, cupV = 2.6, ball = null, over = false;
    const putt = () => { if (!over && !ball) { ball = { x: 250, y: 295 }; Arcade.beep(500, 0.05); } };
    api.setHint('SPACE / Click to putt straight when the moving cup lines up!');
    api.addKey(e => { if (!e.repeat && e.code === 'Space') { e.preventDefault(); putt(); } });
    cv.addEventListener('pointerdown', putt);
    api.raf(() => {
      ctx.fillStyle = '#0f4725'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.setLineDash([6,6]);
      ctx.beginPath(); ctx.moveTo(250, 295); ctx.lineTo(250, 75); ctx.stroke(); ctx.setLineDash([]);
      if (!over) {
        cupX += cupV; if (cupX < 90 || cupX > 410) cupV *= -1;
        if (ball) {
          ball.y -= 9;
          if (ball.y <= 78) {
            if (Math.abs(cupX - 250) < 26) { score++; cupV = Math.sign(cupV) * Math.min(7, Math.abs(cupV) + 0.35); Arcade.sfxWin(); }
            else { misses++; Arcade.sfxLose(); if (misses >= 3) { over = true; api.save(score, score + ' putts'); } }
            ball = null;
          }
        }
      }
      ctx.fillStyle = '#050b16'; ctx.beginPath(); ctx.arc(cupX, 75, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ef4444'; ctx.fillRect(cupX, 40, 2, 35);
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ball ? ball.x : 250, ball ? ball.y : 295, 8, 0, Math.PI * 2); ctx.fill();
      api.setScore(`STREAK: ${score}`); api.setInfo('⛳'.repeat(Math.max(0, 3 - misses)) || '💀');
      if (over) drawOverlay(ctx, cv, `PUTT STREAK · ${score}`, 'CLICK RESTART TO PUTT AGAIN', '#34d399');
    });
  };

  // 11. AIR HOCKEY AI
  E.airhockey = (api) => {
    const { cv, ctx } = api.makeCanvas(540, 340);
    let py = 170, ay = 170, px = 270, pky = 170, vx = 4.2, vy = 2.6, s1 = 0, s2 = 0, over = false;
    api.setHint('Move Mouse / Touch up & down to defend your goal — first to 7 wins!');
    cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); py = Math.max(36, Math.min(cv.height - 36, (e.clientY - r.top) * (cv.height / r.height))); });
    api.raf(() => {
      ctx.fillStyle = '#071429'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.strokeStyle = 'rgba(56,189,248,0.28)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(270, 0); ctx.lineTo(270, 340); ctx.stroke();
      ctx.beginPath(); ctx.arc(270, 170, 44, 0, Math.PI * 2); ctx.stroke();
      if (!over) {
        ay += Math.max(-3.8, Math.min(3.8, (pky - ay) * 0.11));
        px += vx; pky += vy;
        if (pky < 12 || pky > cv.height - 12) vy *= -1;
        if (px < 44 && Math.abs(pky - py) < 42 && vx < 0) { vx = -vx * 1.04; vy = (pky - py) * 0.14; Arcade.beep(660, 0.04); }
        if (px > cv.width - 44 && Math.abs(pky - ay) < 42 && vx > 0) { vx = -vx * 1.04; vy = (pky - ay) * 0.14; Arcade.beep(520, 0.04); }
        if (px < 0) { s2++; Arcade.sfxLose(); px = 270; pky = 170; vx = 4.2; vy = (Math.random()-0.5)*4; }
        if (px > cv.width) { s1++; Arcade.sfxWin(); px = 270; pky = 170; vx = -4.2; vy = (Math.random()-0.5)*4; }
        if (s1 >= 7 || s2 >= 7) { over = true; if (s1 >= 7) api.save(s1 * 10 - s2, `Won ${s1}-${s2}`); }
      }
      ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(28, py, 20, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f45b84'; ctx.beginPath(); ctx.arc(cv.width - 28, ay, 20, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(px, pky, 10, 0, Math.PI * 2); ctx.fill();
      api.setScore(`YOU ${s1} — ${s2} AI`); api.setInfo('FIRST TO 7');
      if (over) drawOverlay(ctx, cv, s1 >= 7 ? '🏆 YOU WIN!' : '🤖 AI WINS!', `FINAL ${s1} - ${s2}`, '#38bdf8');
    });
  };

  // 12. MINI PINBALL BLITZ
  E.pinball = (api) => {
    const { cv, ctx } = api.makeCanvas(360, 420);
    let bx = 180, by = 80, vx = 3.2, vy = 1, score = 0, lives = 3, over = false, px = 180;
    const bumpers = [{x:110,y:130,r:22},{x:250,y:130,r:22},{x:180,y:210,r:24}];
    api.setHint('Move Mouse / Touch to steer the flipper paddle & bounce off neon bumpers!');
    cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); px = Math.max(46, Math.min(cv.width - 46, (e.clientX - r.left) * (cv.width / r.width))); });
    api.raf(() => {
      ctx.fillStyle = '#090b22'; ctx.fillRect(0, 0, cv.width, cv.height);
      if (!over) {
        vy += 0.16; bx += vx; by += vy;
        if (bx < 10 || bx > cv.width - 10) vx *= -1;
        if (by < 10) vy = Math.abs(vy);
        bumpers.forEach(b => {
          const d = Math.hypot(bx - b.x, by - b.y);
          if (d < b.r + 9) {
            const a = Math.atan2(by - b.y, bx - b.x);
            vx = Math.cos(a) * 6.4; vy = Math.sin(a) * 6.4;
            score += 50; Arcade.beep(780, 0.05);
          }
        });
        if (by > 376 && by < 396 && Math.abs(bx - px) < 52 && vy > 0) {
          vy = -7.8; vx = (bx - px) * 0.13; score += 10; Arcade.beep(520, 0.05);
        }
        if (by > cv.height + 16) {
          lives--; Arcade.sfxLose();
          if (lives <= 0) { over = true; api.save(score, score + ' pts'); }
          else { bx = 180; by = 70; vx = (Math.random()-0.5)*5; vy = 1; }
        }
      }
      bumpers.forEach(b => { ctx.fillStyle = '#f472b6'; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill(); });
      ctx.fillStyle = '#38bdf8'; ctx.fillRect(px - 46, 384, 92, 12);
      ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(bx, by, 9, 0, Math.PI * 2); ctx.fill();
      api.setScore(`SCORE: ${score}`); api.setInfo('🪩'.repeat(Math.max(0, lives)) || '💀');
      if (over) drawOverlay(ctx, cv, `GAME OVER · ${score}`, 'CLICK RESTART TO PLAY AGAIN', '#f472b6');
    });
  };

  // 13. TRON LIGHTCYCLES
  E.tron = (api) => {
    const { cv, ctx } = api.makeCanvas(420, 420);
    const S = 10, N = 42;
    let grid = Array.from({length:N}, () => Array(N).fill(0));
    let p1 = { x: 10, y: 21, dx: 1, dy: 0 }, ai = { x: 31, y: 21, dx: -1, dy: 0 };
    let score = 0, over = false, msg = '';
    api.setHint('Arrow Keys / WASD to steer your cyan lightcycle & trap the pink AI!');
    api.addKey(e => {
      const m = { ArrowUp:[0,-1], w:[0,-1], ArrowDown:[0,1], s:[0,1], ArrowLeft:[-1,0], a:[-1,0], ArrowRight:[1,0], d:[1,0] }[e.key];
      if (m && (m[0] !== -p1.dx || m[1] !== -p1.dy)) { e.preventDefault(); p1.dx = m[0]; p1.dy = m[1]; }
    });
    const bad = (x, y) => x < 0 || x >= N || y < 0 || y >= N || grid[y][x] !== 0;
    api.setInterval(() => {
      if (over) return;
      grid[p1.y][p1.x] = 1; grid[ai.y][ai.x] = 2;
      p1.x += p1.dx; p1.y += p1.dy;
      // Simple lookahead AI
      const dirs = [[1,0],[-1,0],[0,1],[0,-1]].filter(([dx,dy]) => !(dx === -ai.dx && dy === -ai.dy) && !bad(ai.x + dx, ai.y + dy));
      if (bad(ai.x + ai.dx, ai.y + ai.dy) && dirs.length) { const pick = dirs[Math.floor(Math.random()*dirs.length)]; ai.dx = pick[0]; ai.dy = pick[1]; }
      ai.x += ai.dx; ai.y += ai.dy;
      const pDead = bad(p1.x, p1.y), aDead = bad(ai.x, ai.y);
      if (pDead || aDead) {
        over = true;
        if (aDead && !pDead) { score += 500; msg = '🏆 YOU TRAPPED THE AI!'; Arcade.sfxWin(); }
        else { msg = '💥 CRASHED!'; Arcade.sfxLose(); }
        api.save(score, score + ' pts');
      } else { score += 5; }
      ctx.fillStyle = '#050a16'; ctx.fillRect(0, 0, cv.width, cv.height);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        if (grid[y][x]) { ctx.fillStyle = grid[y][x] === 1 ? '#22d3ee' : '#f45b84'; ctx.fillRect(x*S+1, y*S+1, S-2, S-2); }
      }
      api.setScore(`SCORE: ${score}`); api.setInfo('LIGHTCYCLES');
      if (over) drawOverlay(ctx, cv, msg, `FINAL SCORE: ${score}`, '#22d3ee');
    }, 85);
  };

  // 14. KEEPY UPPY SOCCER
  E.keepy = (api) => {
    const { cv, ctx } = api.makeCanvas(440, 380);
    let x = 220, y = 140, vx = 1.5, vy = 0, score = 0, over = false;
    api.setHint('Click / Tap the soccer ball to keep it in the air!');
    cv.addEventListener('pointerdown', e => {
      if (over) return;
      const r = cv.getBoundingClientRect();
      const mx = (e.clientX - r.left) * (cv.width / r.width), my = (e.clientY - r.top) * (cv.height / r.height);
      if (Math.hypot(mx - x, my - y) < 46) {
        vy = -9.2; vx = (x - mx) * 0.22; score++; Arcade.beep(580 + Math.min(400, score * 12), 0.05);
      }
    });
    api.raf(() => {
      ctx.fillStyle = '#092418'; ctx.fillRect(0, 0, cv.width, cv.height);
      if (!over) {
        vy += 0.34; x += vx; y += vy;
        if (x < 24 || x > cv.width - 24) vx *= -1;
        if (y > cv.height - 20) { over = true; Arcade.sfxLose(); api.save(score, score + ' juggles'); }
      }
      ctx.font = '42px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('⚽', x, y);
      api.setScore(`JUGGLES: ${score}`); api.setInfo('DON’T DROP IT!');
      if (over) drawOverlay(ctx, cv, `DROPPED! · ${score}`, 'CLICK RESTART TO JUGGLE AGAIN', '#4ade80');
    });
  };

  // 15. PROCEDURAL MAZE ESCAPE (Neon, Dungeon Fog, Ice, Pyramid)
  E.maze = (api, cfg) => {
    const N = cfg.size || 13, S = Math.floor(390 / N);
    const { cv, ctx } = api.makeCanvas(N * S, N * S);
    const grid = Array.from({length:N}, () => Array(N).fill(1));
    const carve = (x, y) => {
      grid[y][x] = 0;
      const dirs = [[2,0],[-2,0],[0,2],[0,-2]].sort(() => Math.random() - 0.5);
      for (const [dx, dy] of dirs) {
        const nx = x + dx, ny = y + dy;
        if (nx > 0 && nx < N - 1 && ny > 0 && ny < N - 1 && grid[ny][nx] === 1) {
          grid[y + dy/2][x + dx/2] = 0; carve(nx, ny);
        }
      }
    };
    carve(1, 1);
    let px = 1, py = 1, gx = N - 2, gy = N - 2, moves = 0, t0 = performance.now(), won = false;
    api.setHint('Arrow Keys / WASD to reach the golden exit portal!');
    const tryMove = (dx, dy) => {
      if (won) return;
      const nx = px + dx, ny = py + dy;
      if (grid[ny] && grid[ny][nx] === 0) {
        px = nx; py = ny; moves++; Arcade.beep(480, 0.025, 'triangle', 0.05);
        if (px === gx && py === gy) {
          won = true; const sec = Math.max(1, Math.round((performance.now() - t0) / 1000));
          const pts = Math.max(100, 1200 - sec * 12 - moves * 2);
          Arcade.sfxWin(); api.save(pts, `${pts} pts (${sec}s)`);
        }
      }
    };
    api.addKey(e => {
      const m = { ArrowUp:[0,-1], w:[0,-1], ArrowDown:[0,1], s:[0,1], ArrowLeft:[-1,0], a:[-1,0], ArrowRight:[1,0], d:[1,0] }[e.key];
      if (m) { e.preventDefault(); tryMove(m[0], m[1]); }
    });
    api.raf(() => {
      ctx.fillStyle = '#050b16'; ctx.fillRect(0, 0, cv.width, cv.height);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        if (cfg.fog && Math.hypot(x - px, y - py) > 3.6) continue;
        if (grid[y][x]) { ctx.fillStyle = cfg.wall || '#1e3a8a'; ctx.fillRect(x*S+1, y*S+1, S-2, S-2); }
      }
      ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(gx*S+S/2, gy*S+S/2, S*0.34, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = cfg.col || '#38bdf8'; ctx.beginPath(); ctx.arc(px*S+S/2, py*S+S/2, S*0.34, 0, Math.PI*2); ctx.fill();
      api.setScore(`MOVES: ${moves}`); api.setInfo(won ? 'ESCAPED!' : `${N}×${N} MAZE`);
      if (won) drawOverlay(ctx, cv, '🏆 MAZE ESCAPED!', `CLEARED IN ${moves} MOVES`, '#fde047');
    });
  };

  // 16. LOCKPICK / SUSHI CHOP TIMING
  E.lockpick = (api, cfg) => {
    const { cv, ctx } = api.makeCanvas(440, 340);
    let ang = 0, dir = 1, target = 1.2, span = 0.55, score = 0, over = false;
    const hit = () => {
      if (over) return;
      let diff = Math.abs(Math.atan2(Math.sin(ang - target), Math.cos(ang - target)));
      if (diff <= span / 2) {
        score++; dir *= -1; target = Math.random() * Math.PI * 2;
        span = Math.max(0.24, 0.58 - score * 0.025); Arcade.sfxWin();
      } else { over = true; Arcade.sfxLose(); api.save(score, score + ' locks'); }
    };
    api.setHint('SPACE / Click right when the marker enters the glowing GREEN zone!');
    api.addKey(e => { if (!e.repeat && e.code === 'Space') { e.preventDefault(); hit(); } });
    cv.addEventListener('pointerdown', hit);
    api.raf(() => {
      ctx.fillStyle = '#070f20'; ctx.fillRect(0, 0, cv.width, cv.height);
      if (!over) ang += dir * (0.048 + Math.min(0.06, score * 0.004));
      const cx = 220, cy = 170, R = 105;
      ctx.strokeStyle = '#1e3354'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI*2); ctx.stroke();
      ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(cx, cy, R, target - span/2, target + span/2); ctx.stroke();
      ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(cx + Math.cos(ang)*R, cy + Math.sin(ang)*R, 12, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = 'bold 34px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(score), cx, cy);
      api.setScore(`STREAK: ${score}`); api.setInfo(cfg.barMode ? 'SLICE ZONE' : 'PICK LOCK');
      if (over) drawOverlay(ctx, cv, `MISSED! · ${score}`, 'CLICK RESTART TO TRY AGAIN', '#fde047');
    });
  };

  return E;
})();
