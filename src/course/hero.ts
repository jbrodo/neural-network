/** Animated, schematic network. This is illustrative, not a training simulation. */
export function mountHero(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const W = 520;
  const H = 340;
  const layers = [3, 5, 5, 2].map((count, i) =>
    Array.from({ length: count }, (_, j) => ({
      x: 65 + i * 130,
      y: H / 2 + (j - (count - 1) / 2) * 55,
    })),
  );
  let frame = 0;
  let start = 0;
  let progress = 1;

  function draw(t: number): void {
    if (!ctx) return;
    ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const ease = 1 - Math.pow(1 - t, 3);

    for (let i = 0; i < layers.length - 1; i++) {
      for (let a = 0; a < layers[i].length; a++) {
        for (let b = 0; b < layers[i + 1].length; b++) {
          const from = layers[i][a];
          const to = layers[i + 1][b];
          const alpha = Math.max(0, Math.min(1, ease * 4 - i));
          ctx.beginPath();
          ctx.moveTo(from.x, from.y);
          ctx.lineTo(to.x, to.y);
          ctx.strokeStyle = `rgba(106, 178, 255, ${alpha * (a === b ? .46 : .17)})`;
          ctx.lineWidth = a === b ? 1.5 : .8;
          ctx.stroke();
          if (t > 0 && t < 1 && (a + b + i) % 4 === 0) {
            const phase = (t * 3.8 - i * .35 + a * .11 + b * .08) % 1;
            if (phase > 0) {
              ctx.beginPath();
              ctx.arc(from.x + (to.x - from.x) * phase, from.y + (to.y - from.y) * phase, 2.4, 0, Math.PI * 2);
              ctx.fillStyle = '#b7ecff';
              ctx.fill();
            }
          }
        }
      }
    }
    layers.forEach((layer, i) => layer.forEach((node, j) => {
      const color = i === 3 && j === 1 ? '#ffb679' : i === 0 ? '#99baff' : '#74e7dc';
      ctx.beginPath();
      ctx.arc(node.x, node.y, 13, 0, Math.PI * 2);
      ctx.fillStyle = '#10243b';
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = color;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(node.x, node.y, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    }));
    ctx.font = `${Math.max(12, 10 * W / Math.max(1, canvas.clientWidth))}px system-ui, sans-serif`;
    ctx.fillStyle = '#bdd0e5';
    ctx.textAlign = 'center';
    ['Ingresso', 'Nascosto 1', 'Nascosto 2', 'Uscita'].forEach((label, i) => ctx.fillText(label, layers[i][0].x, 318));
  }

  function resize(): void {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));
    draw(progress);
  }
  function tick(now: number): void {
    if (!start) start = now;
    progress = Math.min(1, (now - start) / 4400);
    draw(progress);
    if (progress < 1) frame = requestAnimationFrame(tick);
  }
  function stop(): void {
    cancelAnimationFrame(frame);
    progress = 1;
    draw(progress);
  }
  resize();
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(canvas);
  else window.addEventListener('resize', resize);
  if (!motion.matches) frame = requestAnimationFrame(tick);
  motion.addEventListener('change', () => { if (motion.matches) stop(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
}
