/**
 * CINEMATIC BRICK-RED & OBSIDIAN BACKGROUND ENGINE
 * Three-layer atmospheric canvas: Architectural Grid + Brick-Red Volumetric Orbs + Ember Particles
 */
(function () {
  'use strict';

  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [], t = 0, isVisible = true;
  let mouseX = -9999, mouseY = -9999;

  const CFG = {
    particleCount: 52,
    connectionDist: 130,
    colors: [
      'rgba(200, 62, 55,',   // Brick bright
      'rgba(158, 42, 43,',   // Classic brick red
      'rgba(210, 154, 114,', // Warm copper ember
    ],
    gridSpacing: 84,
    gridOpacity: 0.036,
    orbs: [
      { cx: 0.16, cy: 0.22, r: 0.44, color: '#8f1d1d', ox: 65, oy: 48, speed: 0.20 },
      { cx: 0.82, cy: 0.32, r: 0.46, color: '#b3302f', ox: 80, oy: 60, speed: 0.16 },
      { cx: 0.48, cy: 0.82, r: 0.40, color: '#5e1313', ox: 70, oy: 38, speed: 0.14 },
      { cx: 0.65, cy: 0.12, r: 0.28, color: '#9e5c3e', ox: 50, oy: 30, speed: 0.18 },
    ]
  };

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    initParticles();
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < CFG.particleCount; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -Math.random() * 0.18 - 0.04, // subtle upward ember drift
        r: Math.random() * 1.5 + 0.6,
        alpha: Math.random() * 0.55 + 0.25,
        color: CFG.colors[Math.floor(Math.random() * CFG.colors.length)]
      });
    }
  }

  function drawGrid() {
    ctx.strokeStyle = `rgba(200, 62, 55, ${CFG.gridOpacity})`;
    ctx.lineWidth = 0.6;

    for (let x = 0; x <= W; x += CFG.gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y <= H; y += CFG.gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Subtle illuminated intersections near cursor
    if (mouseX > 0) {
      const gx = Math.round(mouseX / CFG.gridSpacing) * CFG.gridSpacing;
      const gy = Math.round(mouseY / CFG.gridSpacing) * CFG.gridSpacing;
      for (let i = -2; i <= 2; i++) {
        for (let j = -2; j <= 2; j++) {
          const nx = gx + i * CFG.gridSpacing;
          const ny = gy + j * CFG.gridSpacing;
          const d = Math.hypot(mouseX - nx, mouseY - ny);
          if (d < CFG.gridSpacing * 2.4) {
            ctx.beginPath();
            ctx.arc(nx, ny, 1.8, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(224, 90, 79, ${0.42 * (1 - d / (CFG.gridSpacing * 2.4))})`;
            ctx.fill();
          }
        }
      }
    }
  }

  function drawOrbs() {
    CFG.orbs.forEach(orb => {
      const cx = W * orb.cx + Math.sin(t * orb.speed) * orb.ox;
      const cy = H * orb.cy + Math.cos(t * orb.speed * 0.72) * orb.oy;
      const r = Math.min(W, H) * orb.r;

      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, orb.color + '26');
      g.addColorStop(0.45, orb.color + '12');
      g.addColorStop(1, 'transparent');

      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    });
  }

  function drawParticles() {
    const len = particles.length;
    const maxD2 = CFG.connectionDist * CFG.connectionDist;

    ctx.lineWidth = 0.55;
    for (let i = 0; i < len; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = W; else if (p.x > W) p.x = 0;
      if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }

      const mdx = mouseX - p.x, mdy = mouseY - p.y;
      const md2 = mdx * mdx + mdy * mdy;
      if (md2 < 42000) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouseX, mouseY);
        ctx.strokeStyle = p.color + `${0.2 * (1 - md2 / 42000)})`;
        ctx.stroke();
      }

      for (let j = i + 1; j < len; j++) {
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < maxD2) {
          const alpha = 0.14 * (1 - d2 / maxD2);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = p.color + `${alpha})`;
          ctx.stroke();
        }
      }
    }

    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + `${p.alpha})`;
      ctx.fill();
    });
  }

  function render() {
    requestAnimationFrame(render);
    if (!isVisible) return;
    t += 0.006;

    ctx.clearRect(0, 0, W, H);
    drawOrbs();
    drawGrid();
    drawParticles();
  }

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 200);
  }, { passive: true });
  window.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
  }, { passive: true });
  window.addEventListener('mouseleave', () => {
    mouseX = -9999; mouseY = -9999;
  }, { passive: true });
  document.addEventListener('visibilitychange', () => {
    isVisible = !document.hidden;
  });

  resize();
  render();
})();
