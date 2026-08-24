/**
 * NEON MATRIX BACKGROUND ENGINE
 * Three-layer system: Grid Lines + Floating Orbs + Particle Field
 * GPU-accelerated, 60fps, zero layout thrashing
 */
(function () {
  'use strict';

  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [], t = 0, isVisible = true;
  let mouseX = -9999, mouseY = -9999;

  // === CONFIG ===================================================
  const CFG = {
    particleCount: 55,
    connectionDist: 120,
    colors: [
      'rgba(0, 229, 160,',  // Emerald
      'rgba(91, 95, 255,',  // Indigo
      'rgba(0, 194, 255,',  // Cyan
    ],
    gridSpacing: 75,
    gridOpacity: 0.04,
    orbs: [
      { cx: 0.15, cy: 0.25, r: 0.38, color: '#00e5a0', ox: 70, oy: 50, speed: 0.28 },
      { cx: 0.80, cy: 0.35, r: 0.42, color: '#5b5fff', ox: 90, oy: 65, speed: 0.22 },
      { cx: 0.50, cy: 0.80, r: 0.35, color: '#00c2ff', ox: 80, oy: 40, speed: 0.18 },
    ]
  };

  // === RESIZE ===================================================
  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    initParticles();
  }

  // === PARTICLES ================================================
  function initParticles() {
    particles = [];
    for (let i = 0; i < CFG.particleCount; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.6 + 0.8,
        color: CFG.colors[Math.floor(Math.random() * CFG.colors.length)]
      });
    }
  }

  // === DRAW GRID LINES ==========================================
  function drawGrid() {
    ctx.strokeStyle = `rgba(0, 229, 160, ${CFG.gridOpacity})`;
    ctx.lineWidth = 0.5;

    // Vertical lines
    for (let x = 0; x <= W; x += CFG.gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    // Horizontal lines
    for (let y = 0; y <= H; y += CFG.gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Highlight intersections near mouse
    if (mouseX > 0) {
      const gx = Math.round(mouseX / CFG.gridSpacing) * CFG.gridSpacing;
      const gy = Math.round(mouseY / CFG.gridSpacing) * CFG.gridSpacing;
      for (let i = -2; i <= 2; i++) {
        for (let j = -2; j <= 2; j++) {
          const nx = gx + i * CFG.gridSpacing;
          const ny = gy + j * CFG.gridSpacing;
          const d = Math.hypot(mouseX - nx, mouseY - ny);
          if (d < CFG.gridSpacing * 2.5) {
            ctx.beginPath();
            ctx.arc(nx, ny, 2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 229, 160, ${0.4 * (1 - d / (CFG.gridSpacing * 2.5))})`;
            ctx.fill();
          }
        }
      }
    }
  }

  // === DRAW GLOWING ORBS ========================================
  function drawOrbs() {
    CFG.orbs.forEach(orb => {
      const cx = W * orb.cx + Math.sin(t * orb.speed) * orb.ox;
      const cy = H * orb.cy + Math.cos(t * orb.speed * 0.7) * orb.oy;
      const r = Math.min(W, H) * orb.r;

      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      // Convert hex color to rgba with low alpha
      const c = orb.color;
      g.addColorStop(0, c + '1a'); // ~10% opacity at center
      g.addColorStop(0.4, c + '0d');
      g.addColorStop(1, 'transparent');

      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    });
  }

  // === DRAW PARTICLES ===========================================
  function drawParticles() {
    const len = particles.length;
    const maxD2 = CFG.connectionDist * CFG.connectionDist;

    // Connection lines
    ctx.lineWidth = 0.5;
    for (let i = 0; i < len; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; else if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; else if (p.y > H) p.y = 0;

      // Mouse interaction
      const mdx = mouseX - p.x, mdy = mouseY - p.y;
      const md2 = mdx * mdx + mdy * mdy;
      if (md2 < 40000) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouseX, mouseY);
        ctx.strokeStyle = p.color + `${0.18 * (1 - md2 / 40000)})`;
        ctx.stroke();
      }

      // Particle-particle lines
      for (let j = i + 1; j < len; j++) {
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < maxD2) {
          const alpha = 0.15 * (1 - d2 / maxD2);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = p.color + `${alpha})`;
          ctx.stroke();
        }
      }
    }

    // Dots
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + '0.8)';
      ctx.fill();
    });
  }

  // === RENDER LOOP ==============================================
  function render() {
    requestAnimationFrame(render);
    if (!isVisible) return;
    t += 0.007;

    ctx.clearRect(0, 0, W, H);
    drawGrid();
    drawOrbs();
    drawParticles();
  }

  // === EVENTS ===================================================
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

  // Init
  resize();
  render();
})();
