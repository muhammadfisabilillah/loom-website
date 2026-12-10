// Animated node graph background for the Loom hero.
// Respects prefers-reduced-motion: renders a static frame when reduced motion is set.

export function initGraphCanvas(canvas) {
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let raf = 0;
  let w = 0, h = 0, dpr = 1;
  const mouse = { x: -9999, y: -9999 };

  const COLORS = {
    accent: [122, 162, 247],
    accent2: [158, 206, 106],
    purple: [187, 154, 247],
  };

  const NODE_COUNT = 42;
  const nodes = [];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seed() {
    nodes.length = 0;
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.0006,
        vy: (Math.random() - 0.5) * 0.0006,
        r: 1.2 + Math.random() * 2.2,
        color: Math.random() < 0.12 ? COLORS.accent2 : (Math.random() < 0.25 ? COLORS.purple : COLORS.accent),
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function frame(t) {
    ctx.clearRect(0, 0, w, h);
    const linkDist = Math.min(w, h) * 0.22;

    // update
    for (const n of nodes) {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > 1) n.vx *= -1;
      if (n.y < 0 || n.y > 1) n.vy *= -1;
    }

    const px = mouse.x / w;
    const py = mouse.y / h;

    // links
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      const ax = a.x * w, ay = a.y * h;
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const bx = b.x * w, by = b.y * h;
        const dx = ax - bx, dy = ay - by;
        const d = Math.hypot(dx, dy);
        if (d < linkDist) {
          const alpha = (1 - d / linkDist) * 0.16;
          ctx.strokeStyle = `rgba(122, 162, 247, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.stroke();
        }
      }
      // link to cursor
      if (mouse.x > 0) {
        const dx = ax - mouse.x, dy = ay - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < linkDist * 1.15) {
          const alpha = (1 - d / (linkDist * 1.15)) * 0.35;
          ctx.strokeStyle = `rgba(158, 206, 106, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }

    // nodes
    for (const n of nodes) {
      const nx = n.x * w, ny = n.y * h;
      const pulse = reduced ? 0.7 : 0.6 + 0.4 * Math.sin(t * 0.001 + n.phase);
      const [r, g, b] = n.color;
      ctx.beginPath();
      ctx.arc(nx, ny, n.r * (0.8 + pulse * 0.4), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${0.35 + pulse * 0.45})`;
      ctx.fill();
    }

    if (!reduced) raf = requestAnimationFrame(frame);
  }

  function onMove(e) {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  }

  function onLeave() {
    mouse.x = -9999;
    mouse.y = -9999;
  }

  resize();
  seed();
  raf = requestAnimationFrame(frame);

  window.addEventListener('resize', () => { resize(); });
  if (!reduced) {
    canvas.parentElement.addEventListener('pointermove', onMove);
    canvas.parentElement.addEventListener('pointerleave', onLeave);
  }

  return () => cancelAnimationFrame(raf);
}
