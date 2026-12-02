/* 首页右侧的粒子装饰。不是整页圣诞书。窄屏少画点，减少动态时只画一帧。 */
'use strict';
(function () {
  const cv = document.getElementById('accent');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = Math.min(innerWidth, innerHeight) < 760;
  const N = small ? 650 : 2200;
  let seed = 20261201;
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const tau = Math.PI * 2;
  const pts = new Float32Array(N * 3);
  const tint = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    let a = rand() * tau;
    let h = Math.pow(rand(), 0.85);
    let r = (1 - h) * (0.78 + 0.22 * (((1 - h) * 7) % 1)) + 0.03;
    let y = -1.02 + h * 1.92;
    if (i % 13 === 0) {
      a = h * 34;
      r = (1 - h) * 1.04 + 0.04;
    } else if (i % 97 === 0) {
      y = 0.96 + rand() * 0.08;
      r = rand() * 0.14;
      a = rand() * tau;
    }
    pts[i * 3] = Math.cos(a) * r;
    pts[i * 3 + 1] = y;
    pts[i * 3 + 2] = Math.sin(a) * r;
    tint[i] = rand();
  }
  let yaw = 0.55;
  let vel = 0;
  let drag = false;
  let moved = false;
  let lastX = 0;
  let downX = 0;
  let wave = 0;
  let waveOn = false;
  let px = 0;
  let py = 0;
  const dprMax = 2;

  function palette() {
    const s = getComputedStyle(document.documentElement);
    return [
      s.getPropertyValue('--c0').trim() || 'rgb(0, 240, 255)',
      s.getPropertyValue('--c1').trim() || 'rgb(255, 43, 214)',
      s.getPropertyValue('--c2').trim() || 'rgb(255, 224, 74)',
    ];
  }

  function resize() {
    const rect = cv.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, dprMax);
    cv.width = Math.max(1, Math.round(rect.width * dpr));
    cv.height = Math.max(1, Math.round(rect.height * dpr));
  }

  function draw() {
    const w = cv.width;
    const h = cv.height;
    const [c0, c1, c2] = palette();
    ctx.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.56;
    const scale = Math.min(w, h) * 0.46;
    const cyaw = Math.cos(yaw);
    const syaw = Math.sin(yaw);
    const rect = cv.getBoundingClientRect();
    const sx = w / Math.max(rect.width, 1);
    const sy = h / Math.max(rect.height, 1);
    ctx.strokeStyle = c0;
    ctx.globalAlpha = 0.28;
    ctx.beginPath();
    ctx.ellipse(cx, cy + scale * 0.92, scale * 0.72, scale * 0.16, 0, 0, tau);
    ctx.stroke();
    for (let i = 0; i < N; i++) {
      const x = pts[i * 3];
      const y = pts[i * 3 + 1];
      const z = pts[i * 3 + 2];
      const rx = cyaw * x + syaw * z;
      const rz = -syaw * x + cyaw * z;
      let dx = cx + rx * scale;
      let dy = cy - y * scale;
      if (waveOn) {
        const ox = px * sx;
        const oy = py * sy;
        const ddx = dx - ox;
        const ddy = dy - oy;
        const dist = Math.hypot(ddx, ddy) / Math.max(scale, 1);
        const ring = Math.exp(-Math.pow((dist - wave) * 4.2, 2)) * (1 - wave / 1.7);
        const len = Math.hypot(ddx, ddy) || 1;
        dx += (ddx / len) * ring * scale * 0.16;
        dy += (ddy / len) * ring * scale * 0.16;
      }
      const depth = (rz + 1.15) / 2.3;
      const spark = tint[i] > 0.965;
      ctx.globalAlpha = spark ? 0.95 : 0.28 + depth * 0.7;
      ctx.fillStyle = spark ? '#fff6d8' : tint[i] < 0.42 ? c0 : tint[i] < 0.8 ? c1 : c2;
      const size = (spark ? 2.6 : 1.15 + depth * 1.35) * (w / 900);
      ctx.fillRect(dx, dy, Math.max(1, size), Math.max(1, size));
    }
    ctx.globalAlpha = 1;
  }

  resize();
  draw();
  addEventListener('resize', () => {
    resize();
    if (reduce) draw();
  });
  new MutationObserver(() => {
    if (reduce) draw();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-palette'] });

  if (reduce) return;

  cv.addEventListener('pointerdown', (e) => {
    drag = true;
    moved = false;
    lastX = downX = e.clientX;
    vel = 0;
    try { cv.setPointerCapture(e.pointerId); } catch { /* ignore */ }
  });
  cv.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    if (Math.abs(e.clientX - downX) > 6) moved = true;
    yaw += dx * 0.012;
    vel = dx * 0.012;
  });
  function up(e) {
    if (!drag) return;
    drag = false;
    if (!moved && e.type === 'pointerup') {
      const rect = cv.getBoundingClientRect();
      px = e.clientX - rect.left;
      py = e.clientY - rect.top;
      wave = 0;
      waveOn = true;
    }
  }
  cv.addEventListener('pointerup', up);
  cv.addEventListener('pointercancel', up);
  cv.addEventListener('contextmenu', (e) => e.preventDefault());

  let last = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    if (!drag) {
      yaw += vel;
      vel *= Math.pow(0.08, dt);
      yaw += dt * 0.18;
    }
    if (waveOn) {
      wave += dt * 1.35;
      if (wave > 1.7) waveOn = false;
    }
    draw();
  }
  requestAnimationFrame(frame);
})();
