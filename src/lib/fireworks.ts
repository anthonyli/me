// One low-resolution pixel grid per scene. Only animate while sparks are alive.
export function fireworks(scene: HTMLElement) {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  scene.append(canvas);
  const colors = ["#ffd139", "#65ebff", "#ff869d", "#b9ffaa"];
  const sparks: { x: number; y: number; vx: number; vy: number; life: number; color: string }[] = [];
  let previous = 0;

  function paint(now: number) {
    const dt = Math.min((now - previous) / 1000, .05);
    previous = now;
    ctx!.clearRect(0, 0, canvas.width, canvas.height);
    if (!scene.classList.contains("night")) sparks.length = 0;
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.life -= dt;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      s.vx *= Math.exp(-2 * dt);
      s.vy = s.vy * Math.exp(-2 * dt) + 64 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      ctx!.fillStyle = s.life > .85 ? "#fffdec" : s.color;
      for (let j = 0; j < 4; j++) {
        ctx!.globalAlpha = Math.min(1, s.life * 3) / (j + 1);
        ctx!.fillRect(Math.round(s.x - j * s.vx * .025), Math.round(s.y - j * s.vy * .025), 1, 1);
      }
    }
    if (sparks.length) requestAnimationFrame(paint);
  }

  return (x: number, y: number) => {
    if (!sparks.length) {
      canvas.width = Math.round(scene.clientWidth / 3);
      canvas.height = Math.round(scene.clientHeight / 3);
      previous = performance.now();
      requestAnimationFrame(paint);
    }
    if (sparks.length > 360) return;
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 52; i++) {
      const angle = i * Math.PI * 2 / 52;
      const speed = 25 + Math.random() * 65;
      sparks.push({
        x: x * canvas.width, y: y * canvas.height,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 12,
        life: .6 + Math.random() * .55, color,
      });
    }
  };
}
