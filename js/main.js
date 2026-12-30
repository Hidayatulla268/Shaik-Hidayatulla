/**
 * MAIN CONTROLLER — Cinematic Brick-Red & Obsidian Portfolio
 * Clean, restrained interactions: reveal, cursor, typing, counters,
 * project category filtering, subtle card tilt, navbar, contact & clipboard
 */
(function () {
  'use strict';

  function initReveal() {
    const els = document.querySelectorAll('.fade-up');
    if (!els.length) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });
    els.forEach(el => obs.observe(el));
  }

  class Typer {
    constructor(el, phrases, delay = 2400, typeMs = 46, delMs = 24) {
      this.el = el; this.phrases = phrases;
      this.delay = delay; this.typeMs = typeMs; this.delMs = delMs;
      this.pi = 0; this.ci = 0; this.del = false;
      this.tick();
    }
    tick() {
      const ph = this.phrases[this.pi];
      this.el.textContent = this.del
        ? ph.substring(0, --this.ci)
        : ph.substring(0, ++this.ci);

      let wait = this.del ? this.delMs : this.typeMs;
      if (!this.del && this.ci === ph.length) { wait = this.delay; this.del = true; }
      else if (this.del && this.ci === 0) {
        this.del = false;
        this.pi = (this.pi + 1) % this.phrases.length;
        wait = 320;
      }
      setTimeout(() => this.tick(), wait);
    }
  }

  function initCursor() {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    if (window.matchMedia('(pointer: coarse)').matches) {
      dot.style.display = 'none';
      ring.style.display = 'none';
      return;
    }

    let mx = -200, my = -200, rx = -200, ry = -200;
    window.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    }, { passive: true });

    (function loopRing() {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(loopRing);
    })();
  }

  function toast(msg, icon = 'fa-circle-check') {
    const c = document.getElementById('toast-container');
    if (!c) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<i class="fa-solid ${icon}"></i><span>${msg}</span>`;
    c.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 350); }, 3400);
  }

  function initStats() {
    const els = document.querySelectorAll('.metric-num[data-target]');
    if (!els.length) return;
    const obs = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      obs.disconnect();
      els.forEach(el => {
        const target = +el.dataset.target;
        const suf = el.dataset.suffix || '';
        let n = 0;
        const step = Math.max(1, Math.ceil(target / 20));
        const t = setInterval(() => {
          n = Math.min(n + step, target);
          el.textContent = n + suf;
          if (n >= target) clearInterval(t);
        }, 46);
      });
    }, { threshold: 0.4 });
    const ref = document.querySelector('.hero-metrics');
    if (ref) obs.observe(ref);
  }

  function initProjectFilter() {
    const btns = document.querySelectorAll('.proj-filter');
    const cards = document.querySelectorAll('.projects-grid .project-card');
    if (!btns.length) return;

    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const f = btn.dataset.pfilter;
        cards.forEach(c => {
          const cats = (c.dataset.pcats || '').split(' ');
          const match = f === 'all' || cats.includes(f);
          c.style.display = match ? '' : 'none';
          if (match) c.classList.add('visible');
        });
      });
    });
  }

  function initNav() {
    const nav = document.getElementById('navbar');
    const toggle = document.querySelector('.mobile-toggle');
    const links = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-link');

    if (toggle && links) {
      toggle.addEventListener('click', () => {
        links.classList.toggle('open');
        const spans = toggle.querySelectorAll('span');
        const open = links.classList.contains('open');
        spans[0].style.transform = open ? 'rotate(45deg) translate(5px,5px)' : '';
        spans[1].style.opacity = open ? '0' : '1';
        spans[2].style.transform = open ? 'rotate(-45deg) translate(5px,-5px)' : '';
      });
      navLinks.forEach(l => l.addEventListener('click', () => {
        links.classList.remove('open');
        const spans = toggle.querySelectorAll('span');
        spans[0].style.transform = ''; spans[1].style.opacity = '1'; spans[2].style.transform = '';
      }));
    }

    let scrolled = false;
    window.addEventListener('scroll', () => {
      if (!scrolled) {
        requestAnimationFrame(() => {
          nav.classList.toggle('scrolled', window.scrollY > 40);
          scrolled = false;
        });
        scrolled = true;
      }
    }, { passive: true });

    const sections = document.querySelectorAll('section[id]');
    const linkObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${e.target.id}`));
        }
      });
    }, { threshold: 0.25 });
    sections.forEach(s => linkObs.observe(s));
  }

  function initTilt() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    document.querySelectorAll('.project-card:not(.featured)').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `translateY(-6px) perspective(900px) rotateX(${-y * 3}deg) rotateY(${x * 3}deg)`;
      }, { passive: true });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; }, { passive: true });
    });
  }

  function initContact() {
    const form = document.getElementById('portfolio-contact-form');
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('form-name')?.value.trim();
        const email = document.getElementById('form-email')?.value.trim();
        const msg = document.getElementById('form-message')?.value.trim();
        if (!name || !email || !msg) {
          toast('Please complete all fields.', 'fa-triangle-exclamation');
          return;
        }
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`${msg}\n\n— ${name} (${email})`);
        toast(`Opening email client to contact Shaik...`, 'fa-paper-plane');
        window.location.href = `mailto:hidayatullashaik268@gmail.com?subject=${subject}&body=${body}`;
        form.reset();
      });
    }

    document.querySelectorAll('.copy-email-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        navigator.clipboard.writeText('hidayatullashaik268@gmail.com')
          .then(() => toast('Email copied to clipboard.', 'fa-copy'))
          .catch(() => { window.location.href = 'mailto:hidayatullashaik268@gmail.com'; });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const typingEl = document.getElementById('hero-typing-text');
    if (typingEl) {
      new Typer(typingEl, [
        'Full-Stack & AI Systems Engineer',
        'Multi-Agent & XAI Architect',
        'Real-Time Web & Cloud Builder',
        'Android & Spatial UI Developer'
      ]);
    }

    initReveal();
    initCursor();
    initStats();
    initProjectFilter();
    initNav();
    initTilt();
    initContact();
  });
})();
