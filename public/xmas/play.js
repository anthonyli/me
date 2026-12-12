/* 官网首页的玩法：指针会推开散点，点空白处震荡，接住星光。不是圣诞树。 */
'use strict';
(function () {
  const root = document.documentElement;
  const cv = document.getElementById('sparks');
  const box = document.getElementById('orbs');
  const toastEl = document.getElementById('play-toast');
  if (!cv || !box || !document.getElementById('play-lv')) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = Math.min(innerWidth, innerHeight) < 760;
  const N = reduce ? 0 : small ? 280 : 700;
  const ctx = reduce ? null : cv.getContext('2d');
  let seed = 20260312;
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const pts = [];
  for (let i = 0; i < N; i++) {
    pts.push({
      x: rand(),
      y: rand(),
      vx: (rand() - 0.5) * 0.00035,
      vy: (rand() - 0.5) * 0.00035,
      c: rand(),
      s: 0.6 + rand() * 1.6,
    });
  }
  let px = -1;
  let py = -1;
  let wave = 0;
  let waveOn = false;
  let wx = 0;
  let wy = 0;

  const BADGES = [
    ['orb', '星光', '接住第一颗星光'],
    ['combo', '连击', '达成 5 连击'],
    ['tour', '看过', '滚过首页的主要段落'],
    ['hue', '换色', '换过一次配色'],
    ['poke', '手痒', '点了空白处 12 次'],
    ['works', '三件', '点开过 PageOn、Pet Bloom 和 Compare'],
  ];
  const need = (level) => 50 + 30 * level;
  let state = { xp: 0, lv: 1, badges: {}, seen: {}, pokes: 0, picked: [] };
  try {
    Object.assign(state, JSON.parse(localStorage.getItem('sangmu-play') || '{}'));
  } catch (err) {}
  const save = () => {
    try { localStorage.setItem('sangmu-play', JSON.stringify(state)); } catch (err) {}
  };
  let combo = 0;
  let comboT = 0;
  let toastTimer = 0;

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }
  function renderBadges() {
    const host = document.getElementById('play-badges');
    if (!host) return;
    host.replaceChildren(...BADGES.map((badge) => {
      const mark = document.createElement('i');
      mark.className = 'bdg' + (state.badges[badge[0]] ? ' on' : '');
      mark.title = badge[1] + '：' + badge[2];
      return mark;
    }));
  }
  function award(id) {
    if (state.badges[id]) return;
    state.badges[id] = 1;
    save();
    renderBadges();
    const badge = BADGES.find((item) => item[0] === id);
    toast('解锁 · ' + badge[1] + '｜' + badge[2]);
  }
  function hud() {
    const lv = document.getElementById('play-lv');
    const fill = document.getElementById('play-xp');
    const comboEl = document.getElementById('play-combo');
    if (lv) lv.textContent = 'LV ' + state.lv;
    if (fill) fill.style.width = (100 * state.xp / need(state.lv)) + '%';
    if (comboEl) comboEl.textContent = combo > 1 ? '×' + combo : '';
  }
  function addXP(n) {
    state.xp += n;
    while (state.xp >= need(state.lv)) {
      state.xp -= need(state.lv);
      state.lv += 1;
      toast('LEVEL UP · LV ' + state.lv);
    }
    save();
    hud();
  }
  function pop(x, y, text) {
    const node = document.createElement('div');
    node.className = 'play-pop';
    node.textContent = text;
    node.style.left = x + 'px';
    node.style.top = y + 'px';
    document.body.append(node);
    setTimeout(() => node.remove(), 800);
  }
  function hit(x, y, amount) {
    combo += 1;
    comboT = 2.2;
    const gain = Math.min(combo, 8);
    addXP(amount + gain);
    pop(x, y, '+' + (amount + gain));
    if (combo >= 5) award('combo');
    hud();
  }

  let palette, inks;
  function colors() {
    const key = root.dataset.palette;
    if (inks && key === palette) return inks;
    palette = key;
    const style = getComputedStyle(root);
    inks = [
      style.getPropertyValue('--c0').trim() || 'rgb(0,240,255)',
      style.getPropertyValue('--c1').trim() || 'rgb(255,43,214)',
      style.getPropertyValue('--c2').trim() || 'rgb(255,224,74)',
    ];
    return inks;
  }
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    cv.width = Math.max(1, Math.round(innerWidth * dpr));
    cv.height = Math.max(1, Math.round(innerHeight * dpr));
  }
  function draw() {
    const w = cv.width;
    const h = cv.height;
    const [c0, c1, c2] = colors();
    ctx.clearRect(0, 0, w, h);
    const pointing = px >= 0 && py >= 0;
    const sx = pointing ? (px / innerWidth) * w : 0;
    const sy = pointing ? (py / innerHeight) * h : 0;
    const radius = w * 0.12;
    const ox = waveOn ? (wx / innerWidth) * w : 0;
    const oy = waveOn ? (wy / innerHeight) * h : 0;
    for (const p of pts) {
      p.x = (p.x + p.vx + 1) % 1;
      p.y = (p.y + p.vy + 1) % 1;
      if (pointing) {
        const dx = p.x * w - sx;
        const dy = p.y * h - sy;
        const dist = Math.abs(dx) < radius && Math.abs(dy) < radius ? Math.hypot(dx, dy) : 0;
        if (dist < radius && dist > 0) {
          p.x += (dx / dist) * 0.004;
          p.y += (dy / dist) * 0.004;
        }
      }
      let x = p.x * w;
      let y = p.y * h;
      if (waveOn) {
        const ddx = x - ox;
        const ddy = y - oy;
        const distance = Math.hypot(ddx, ddy);
        const dist = distance / w;
        const ring = Math.exp(-Math.pow((dist - wave) * 5, 2));
        const len = distance || 1;
        x += (ddx / len) * ring * 18;
        y += (ddy / len) * ring * 18;
      }
      ctx.globalAlpha = 0.35 + p.c * 0.45;
      ctx.fillStyle = p.c < 0.45 ? c0 : p.c < 0.8 ? c1 : c2;
      ctx.fillRect(x, y, p.s, p.s);
    }
    ctx.globalAlpha = 1;
  }

  if (!reduce) {
    resize();
    addEventListener('resize', resize);
    addEventListener('pointermove', (event) => {
      px = event.clientX;
      py = event.clientY;
    });
    let last = 0;
    const frame = (now) => {
      requestAnimationFrame(frame);
      if (document.hidden || root.classList.contains('playing-intro')) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      if (waveOn) {
        wave += dt * 1.2;
        if (wave > 1.4) waveOn = false;
      }
      if (comboT > 0) {
        comboT -= dt;
        if (comboT <= 0) {
          combo = 0;
          hud();
        }
      }
      draw();
    };
    requestAnimationFrame(frame);
  } else {
    cv.style.display = 'none';
  }

  function shock(x, y) {
    wx = x;
    wy = y;
    wave = 0;
    waveOn = true;
    state.pokes = (state.pokes || 0) + 1;
    hit(x, y, 2);
    if (state.pokes >= 12) award('poke');
  }
  document.addEventListener('pointerdown', (event) => {
    if (root.classList.contains('playing-intro')) return;
    if (event.target.closest('a, button, input, textarea, select, summary, dialog, .orb')) return;
    shock(event.clientX, event.clientY);
  });

  function spawnOrb() {
    if (root.classList.contains('playing-intro') || document.hidden || box.children.length >= 2) return;
    const x = 48 + Math.random() * Math.max(80, innerWidth - 120);
    const y = 140 + Math.random() * Math.max(80, innerHeight - 240);
    const orb = document.createElement('button');
    orb.type = 'button';
    orb.className = 'orb';
    orb.setAttribute('aria-label', '接住星光');
    orb.style.left = x + 'px';
    orb.style.top = y + 'px';
    let gone = false;
    const kill = () => {
      if (gone) return;
      gone = true;
      orb.classList.add('out');
      setTimeout(() => orb.remove(), 280);
    };
    orb.addEventListener('click', () => {
      if (gone) return;
      kill();
      hit(x, y, 12);
      award('orb');
      wx = x;
      wy = y;
      wave = 0;
      waveOn = true;
    });
    box.append(orb);
    setTimeout(kill, reduce ? 9000 : 7000);
  }
  function armOrbs() {
    if (root.classList.contains('playing-intro')) {
      setTimeout(armOrbs, 400);
      return;
    }
    spawnOrb();
    setInterval(spawnOrb, reduce ? 12000 : 8000);
  }
  setTimeout(armOrbs, reduce ? 1600 : 1200);

  document.querySelector('[data-palette-toggle]')?.addEventListener('click', () => {
    award('hue');
  });
  const wanted = ['PageOn', 'Pet Bloom', 'Compare'];
  const picked = new Set(Array.isArray(state.picked) ? state.picked : []);
  document.addEventListener('sangmu-feature', (event) => {
    const name = event.detail && event.detail.name;
    if (!name || picked.has(name)) return;
    picked.add(name);
    state.picked = [...picked];
    save();
    addXP(10);
    if (wanted.every((item) => picked.has(item))) award('works');
  });

  const sections = ['top', 'playworks', 'annual', 'channels', 'projects', 'about'];
  const seen = new Set(Object.keys(state.seen || {}));
  const mark = (id) => {
    if (!id || seen.has(id)) return;
    seen.add(id);
    state.seen[id] = 1;
    save();
    addXP(8);
    if (sections.every((name) => seen.has(name))) award('tour');
  };
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio > 0.35) mark(entry.target.id);
      }
    }, { threshold: [0.35, 0.6] });
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
  }

  renderBadges();
  hud();
})();
