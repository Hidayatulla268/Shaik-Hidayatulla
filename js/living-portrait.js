/**
 * LIVING PORTRAIT ENGINE — Cinematic 2.5D Motion, Breathing, Parallax & Studio Light
 * Brings studio portraits to life with continuous organic motion:
 * - Natural multi-harmonic breathing & posture sway (never static)
 * - Smooth cursor-tracked 3D perspective tilt & subject/light counter-parallax
 * - Scroll-driven cinema dolly glide
 * - Live atmospheric studio rim-light sweep & depth-layered ember particles
 * Respects prefers-reduced-motion.
 */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCoarse = window.matchMedia('(pointer: coarse)').matches;

  function setupPortrait(frame, opts) {
    const img = frame.querySelector('img');
    const light = frame.querySelector('.portrait-rim-sweep');
    const sheen = frame.querySelector('.portrait-glass-sheen');
    const glow = frame.querySelector('.portrait-halo-orb');
    const canvas = frame.querySelector('.portrait-particles');
    if (!img) return;

    const ctx = canvas ? canvas.getContext('2d') : null;
    let cw = 0, ch = 0;
    const dust = [];

    function resizeCanvas() {
      if (!canvas) return;
      const r = frame.getBoundingClientRect();
      cw = canvas.width = Math.max(1, Math.round(r.width));
      ch = canvas.height = Math.max(1, Math.round(r.height));
    }

    function initDust() {
      dust.length = 0;
      const count = opts.particles || 18;
      for (let i = 0; i < count; i++) {
        dust.push({
          x: Math.random(),
          y: Math.random(),
          vx: (Math.random() - 0.5) * 0.00028,
          vy: -(Math.random() * 0.00045 + 0.00018),
          r: Math.random() * 2.1 + 0.7,
          depth: Math.random() * 0.7 + 0.3,
          a: Math.random() * 0.45 + 0.18,
          hue: Math.random() > 0.35 ? '224,90,79' : '214,162,120',
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    resizeCanvas();
    initDust();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    // State
    let mx = 0, my = 0;       // target normalized pointer (-1..1)
    let px = 0, py = 0;       // smoothed pointer
    let hover = 0, hoverT = 0;
    let visible = true;
    let t = opts.phase || 0;

    if (!isCoarse) {
      window.addEventListener('mousemove', e => {
        const r = frame.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        mx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.55)));
        my = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.55)));
      }, { passive: true });

      frame.addEventListener('mouseenter', () => { hoverT = 1; }, { passive: true });
      frame.addEventListener('mouseleave', () => { hoverT = 0; }, { passive: true });
    }

    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
    }, { threshold: 0.02 }).observe(frame);

    function drawDust(time) {
      if (!ctx || !cw || !ch) return;
      ctx.clearRect(0, 0, cw, ch);
      for (const d of dust) {
        d.x += d.vx + Math.sin(time * 0.6 + d.phase) * 0.00018;
        d.y += d.vy;
        if (d.y < -0.05) { d.y = 1.05; d.x = Math.random(); }
        if (d.x < -0.05) d.x = 1.05;
        if (d.x > 1.05) d.x = -0.05;

        const ox = (px * -18 * d.depth);
        const oy = (py * -14 * d.depth);
        const x = d.x * cw + ox;
        const y = d.y * ch + oy;
        const pulse = 0.65 + 0.35 * Math.sin(time * 1.4 + d.phase);
        const alpha = d.a * pulse;

        const g = ctx.createRadialGradient(x, y, 0, x, y, d.r * 3.4);
        g.addColorStop(0, `rgba(${d.hue}, ${alpha})`);
        g.addColorStop(1, `rgba(${d.hue}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, d.r * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function tick() {
      requestAnimationFrame(tick);
      if (!visible || reduceMotion) return;

      t += 0.016;
      px += (mx - px) * 0.055;
      py += (my - py) * 0.055;
      hover += (hoverT - hover) * 0.08;

      // Scroll-driven cinema dolly offset (-1..1)
      const rect = frame.getBoundingClientRect();
      const vpMid = window.innerHeight * 0.5;
      const cardMid = rect.top + rect.height * 0.5;
      const scrollNorm = Math.max(-1, Math.min(1, (cardMid - vpMid) / window.innerHeight));

      // Organic multi-harmonic human breathing & relaxed posture sway
      const breathCycle = Math.sin(t * 1.28);             // ~4.9s natural breath
      const slowSwayX   = Math.sin(t * 0.48) * 3.8 + Math.sin(t * 0.89) * 1.5;
      const microTilt   = Math.sin(t * 0.55) * 0.95 + Math.cos(t * 0.37) * 0.45;
      const headBobY    = breathCycle * -3.6;

      // Subtle living zoom (never static) + hover push-in
      const baseScale = opts.baseScale || 1.07;
      const breatheScaleY = baseScale + breathCycle * 0.012 + hover * 0.025;
      const breatheScaleX = baseScale + breathCycle * 0.006 + hover * 0.025;

      // Subject parallax shift (anchored bottom-center so shoulders breathe naturally)
      const shiftX = slowSwayX + px * (opts.panX || 11);
      const shiftY = headBobY + scrollNorm * (opts.scrollY || -14) + py * (opts.panY || 7);
      const rotZ   = microTilt + px * 0.55;

      img.style.transform =
        `translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px, 0) ` +
        `scale(${breatheScaleX.toFixed(4)}, ${breatheScaleY.toFixed(4)}) ` +
        `rotate(${rotZ.toFixed(2)}deg)`;

      // Frame subtle 3D perspective tilt tracking cursor & gentle float
      const frameRotY = px * (opts.tiltY || 6.5) + Math.sin(t * 0.42) * 1.1;
      const frameRotX = -py * (opts.tiltX || 4.8) + Math.cos(t * 0.38) * 0.7;
      const floatY    = Math.sin(t * 0.72 + (opts.phase || 0)) * 5;
      frame.style.transform =
        `perspective(1100px) translate3d(0, ${floatY.toFixed(2)}px, 0) ` +
        `rotateX(${frameRotX.toFixed(2)}deg) rotateY(${frameRotY.toFixed(2)}deg)`;

      // Breathing studio rim-light behind shoulders
      if (light) {
        const lx = 52 + Math.sin(t * 0.62) * 20 + px * 16;
        const ly = 36 + Math.cos(t * 0.54) * 12 + py * 12;
        const op = 0.32 + 0.14 * Math.sin(t * 1.1) + hover * 0.12;
        light.style.background =
          `radial-gradient(circle 68% at ${lx.toFixed(1)}% ${ly.toFixed(1)}%, ` +
          `rgba(204, 58, 50, ${op.toFixed(3)}) 0%, rgba(128, 22, 22, ${(op * 0.45).toFixed(3)}) 45%, transparent 75%)`;
      }

      // Soft sweeping glass reflection reacting to cursor & time
      if (sheen) {
        const sx = 50 + Math.sin(t * 0.36) * 32 + px * 28;
        const sy = 24 + py * 20;
        sheen.style.background =
          `radial-gradient(ellipse 55% 42% at ${sx.toFixed(1)}% ${sy.toFixed(1)}%, ` +
          `rgba(255, 240, 232, ${(0.085 + hover * 0.05).toFixed(3)}) 0%, transparent 70%)`;
      }

      // Ambient outer studio halo pulse
      if (glow) {
        const gp = 0.24 + 0.10 * Math.sin(t * 0.95);
        glow.style.opacity = gp.toFixed(3);
        glow.style.transform =
          `translate3d(${(px * -10).toFixed(1)}px, ${(py * -8).toFixed(1)}px, 0) scale(${(1 + Math.sin(t * 0.7) * 0.05).toFixed(3)})`;
      }

      drawDust(t);
    }

    if (!reduceMotion) {
      tick();
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.hero-portrait-frame').forEach(el => {
      setupPortrait(el, { baseScale: 1.08, panX: 12, panY: 8, scrollY: -18, tiltX: 5.5, tiltY: 7.5, particles: 22, phase: 0 });
    });
    document.querySelectorAll('.about-portrait-card').forEach(el => {
      setupPortrait(el, { baseScale: 1.06, panX: 9, panY: 6, scrollY: -14, tiltX: 4, tiltY: 5.5, particles: 16, phase: 1.8 });
    });
  });
})();
