/**
 * MAIN CONTROLLER — Cinematic Brick-Red & Obsidian Portfolio
 * Scroll reveal, custom cursor, typing effect, project & skill filters,
 * animated counters, 3D tilt, Farm-Q demo, recruiter AI assistant, contact form
 */
(function () {
  'use strict';

  // ── SCROLL REVEAL ──────────────────────────────────────────────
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

  // ── TYPING EFFECT ──────────────────────────────────────────────
  class Typer {
    constructor(el, phrases, delay = 2300, typeMs = 48, delMs = 24) {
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

  // ── CUSTOM CURSOR ──────────────────────────────────────────────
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

  // ── TOAST ──────────────────────────────────────────────────────
  function toast(msg, icon = 'fa-circle-check') {
    const c = document.getElementById('toast-container');
    if (!c) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<i class="fa-solid ${icon}"></i><span>${msg}</span>`;
    c.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 350); }, 3600);
  }

  // ── STAT COUNTERS ──────────────────────────────────────────────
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
        const step = Math.max(1, Math.ceil(target / 24));
        const t = setInterval(() => {
          n = Math.min(n + step, target);
          el.textContent = n + suf;
          if (n >= target) clearInterval(t);
        }, 42);
      });
    }, { threshold: 0.4 });
    const ref = document.querySelector('.hero-metrics');
    if (ref) obs.observe(ref);
  }

  // ── SKILL BARS ─────────────────────────────────────────────────
  function initSkillBars() {
    const fills = document.querySelectorAll('.skill-fill[data-w]');
    if (!fills.length) return;
    const obs = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      obs.disconnect();
      fills.forEach(f => { f.style.width = f.dataset.w; });
    }, { threshold: 0.12 });
    const sec = document.getElementById('skills');
    if (sec) obs.observe(sec);
  }

  // ── PROJECT FILTER ─────────────────────────────────────────────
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

  // ── SKILLS FILTER ──────────────────────────────────────────────
  function initSkillFilter() {
    const btns = document.querySelectorAll('.skill-filter');
    const cards = document.querySelectorAll('.skills-grid .skill-card');
    if (!btns.length) return;

    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const f = btn.dataset.filter;
        cards.forEach(c => {
          const match = f === 'all' || c.dataset.category === f;
          c.style.display = match ? 'flex' : 'none';
          if (match) {
            c.classList.add('visible');
            const fill = c.querySelector('.skill-fill[data-w]');
            if (fill) fill.style.width = fill.dataset.w;
          }
        });
      });
    });
  }

  // ── NAVBAR ─────────────────────────────────────────────────────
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

  // ── CARD TILT ──────────────────────────────────────────────────
  function initTilt() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    document.querySelectorAll('.project-card:not(.featured), .studio-panel').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `translateY(-6px) perspective(850px) rotateX(${-y * 3.5}deg) rotateY(${x * 3.5}deg)`;
      }, { passive: true });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; }, { passive: true });
    });
  }

  // ── AI STUDIO — FARM-Q DEMO ────────────────────────────────────
  function initFarmQ() {
    const chips = document.querySelectorAll('.crop-chip');
    const btn = document.getElementById('run-diagnosis-btn');
    const out = document.getElementById('ai-diagnosis-output');
    const sel = document.getElementById('symptom-select');
    if (!btn || !out) return;

    let activeCrop = 'Wheat';
    chips.forEach(c => {
      c.addEventListener('click', () => {
        chips.forEach(x => x.classList.remove('active'));
        c.classList.add('active');
        activeCrop = c.dataset.crop;
      });
    });

    const responses = {
      'Wheat-yellow': '<strong>Wheat — Yellowing Leaves</strong><br>Likely nitrogen deficiency or early stripe rust. Apply balanced NPK fertilizer and inspect for <em>Puccinia striiformis</em>. Improve field drainage and schedule a follow-up check in 5 days.',
      'Wheat-pest': '<strong>Wheat — Pest Infestation</strong><br>Patterns indicate aphids or Hessian fly pressure. Apply neem-based biopesticide early morning, isolate heavily affected patches, and rotate crops next season.',
      'Wheat-drought': '<strong>Wheat — Drought Stress</strong><br>Trigger supplemental irrigation immediately. Add organic mulch to lower evaporation and consider a potassium foliar spray to strengthen stress tolerance.',
      'Tomato-yellow': '<strong>Tomato — Yellowing Leaves</strong><br>Consistent with early blight or magnesium deficiency. Remove affected lower foliage, improve airflow, and apply diluted Epsom salt foliar feed weekly.',
      'Tomato-pest': '<strong>Tomato — Pest Infestation</strong><br>Likely whitefly or spider mite activity. Treat undersides of leaves with insecticidal soap every 3 days and introduce reflective mulch.',
      'Tomato-drought': '<strong>Tomato — Drought Stress</strong><br>Irrigate consistently at soil level every 48 hours to prevent blossom-end rot. Apply straw mulch around the root zone.',
      'Rice-yellow': '<strong>Rice — Yellowing</strong><br>Check for iron deficiency or bacterial leaf blight. Drain standing water briefly, apply recommended iron sulfate, and avoid excess nitrogen.',
      'Rice-pest': '<strong>Rice — Pest Infestation</strong><br>Indicators suggest brown planthopper. Apply targeted control at stem base and protect natural predators by avoiding broad-spectrum sprays.',
      'Rice-drought': '<strong>Rice — Drought Stress</strong><br>Prioritize re-flooding during the heading stage. Adopt alternate wetting-and-drying scheduling to conserve available water.',
      'Cotton-yellow': '<strong>Cotton — Yellowing</strong><br>Possible Fusarium wilt or zinc deficiency. Apply zinc sulfate foliar spray and verify soil pH remains between 6.0 and 7.0.',
      'Cotton-pest': '<strong>Cotton — Pest Infestation</strong><br>Watch for bollworm or aphid colonies. Deploy pheromone traps and apply Bt-based bio-insecticide during early larval stages.',
      'Cotton-drought': '<strong>Cotton — Drought Stress</strong><br>Critical sensitivity during flowering. Perform deep irrigation immediately and support recovery with potassium-rich nutrition.',
    };

    btn.addEventListener('click', () => {
      const key = `${activeCrop}-${sel.value}`;
      const ans = responses[key];
      btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> <span>Analyzing...</span>';
      btn.disabled = true;
      out.innerHTML = '';

      setTimeout(() => {
        btn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> <span>Run Diagnosis</span>';
        btn.disabled = false;
        out.innerHTML = ans || `<strong>Diagnosis Ready</strong><br>Crop: ${activeCrop} analyzed. Consult a local agronomist for field-specific treatment.`;
      }, 780);
    });
  }

  // ── RECRUITER AI ASSISTANT ─────────────────────────────────────
  function initChat() {
    const msgs = document.getElementById('ai-chat-messages');
    const input = document.getElementById('ai-chat-input');
    const send = document.getElementById('ai-chat-send');
    const chips = document.querySelectorAll('.prompt-chip');
    if (!msgs || !input || !send) return;

    const rules = [
      { keys: ['rescu', 'emergency', 'ambulance', 'dispatch', 'bengaluru'], reply: '<strong>RescuELINK</strong> is Shaik\'s flagship autonomous emergency dispatch platform (India Edition). It integrates <strong>Gemini 3.8 Flash</strong> multimodal vision, IoT telemetry, satellite GIS, 112/108/101/100 helpline routing, and traffic signal preemption on a Dockerized <strong>FastAPI + React 19</strong> stack. Live at rescu-elink.vercel.app.' },
      { keys: ['cyber', 'sih', '26183', 'forensic', 'crypto'], reply: '<strong>CyberTrace</strong> targets <strong>SIH 2026 Problem Statement PS-26183</strong> (Ministry of Home Affairs / I4C). It traces fraud-linked crypto exchanges and UPI banking rails from suspect identifiers with a 15-layer security shield and comprehensive PDF architecture documentation.' },
      { keys: ['dharani', 'land', 'shap', 'xgboost', '26017', 'gis'], reply: '<strong>DharaniDrishti AI (PS-26017)</strong> predicts statutory land acquisition delays across highways, rail, metro, and airports using ensemble ML (<strong>XGBoost / LightGBM / Random Forest</strong>), <strong>SHAP</strong> explainability waterfalls, and Leaflet / Google Maps GIS.' },
      { keys: ['silent', 'mic', 'meet', 'poll', 'auditorium', 'qr'], reply: '<strong>SilentMic</strong> is a production <strong>Google Meet Add-on</strong> with a zero-login mobile PWA. Speakers get a 320px host side panel, draggable floating QR widget, live MCQ/text polls, identity controls, PostgreSQL/PL/pgSQL migrations, and CSV/JSON exports.' },
      { keys: ['content', 'iq', 'hindsight', 'groq', 'hackwith'], reply: '<strong>ContentIQ</strong> (HackwithHyderabad 3.0) is an AI content strategy agent powered by <strong>Hindsight persistent memory</strong> and <strong>Groq Llama 3.3 70B</strong> on Next.js 16 + FastAPI. It remembers past campaign outcomes, brand voice, and failed angles.' },
      { keys: ['finpulse', 'finance', 'upi', 'budget', 'apk', 'salary'], reply: '<strong>FinPulse</strong> converts monthly salary into live daily &amp; hourly spending allowances for India, parses HDFC/ICICI/SBI/Axis &amp; GPay/PhonePe/Paytm CSVs, detects impulse leaks, and ships as a <strong>Next.js 16 web app + Capacitor Android APK</strong>.' },
      { keys: ['origin', 'flow', 'kotlin', 'compose', 'android', 'wheel'], reply: '<strong>Origin-Flow</strong> is a native Android spatial context engine built with <strong>Kotlin, Jetpack Compose &amp; AccessibilityService</strong>. It uses a custom <code>OverlayLifecycleOwner</code> to render a floating radial Intent-Wheel over any app.' },
      { keys: ['vvitu', 'portal', 'erp', 'django', 'college'], reply: '<strong>VVITU Portal</strong> is a production multi-role <strong>Django + PostgreSQL</strong> college ERP covering Students, Faculty, HODs, DEOs, and Admins with AI attendance prediction, emergency leave workflows, and syllabus milestone planners.' },
      { keys: ['farm', 'crop', 'agri'], reply: '<strong>Farm-Q</strong> is a multimodal Gemini agriculture assistant that diagnoses crop diseases from leaf photos, offers weather-aware schedules, stores offline history, and reads guidance aloud in English, Hindi, and Telugu.' },
      { keys: ['debate', 'multiagent', 'nexus', 'prime'], reply: '<strong>Multi-Agent Debate Arena</strong> pits two Gemini 2.0 Flash agents (PRIME vs NEXUS) across 5 rounds with a Supreme Judge agent scoring both sides across 4 criteria.' },
      { keys: ['resume', 'cv', 'pdf', 'skill', 'stack', 'tech', 'hire'], reply: 'Shaik works across <strong>TypeScript, React 19, Next.js 16, Python, FastAPI, Django, PostgreSQL/PL/pgSQL, Kotlin/Jetpack Compose, Docker, Gemini API, Groq Llama 3.3, Hindsight, XGBoost &amp; SHAP</strong>. Open his print-ready PDF resume via <strong>resume.html</strong>!' },
      { keys: ['contact', 'email', 'reach', 'github'], reply: 'Reach Shaik at <strong>hidayatullashaik268@gmail.com</strong> or browse all repositories at <strong>github.com/Hidayatulla268</strong>.' },
      { keys: ['hi', 'hello', 'hey', 'who'], reply: 'Hi! Shaik Hidayatulla is a CS engineer at VVITU specializing in Full-Stack, Applied AI, and Android systems. Ask about <strong>RescuELINK</strong>, <strong>CyberTrace</strong>, <strong>DharaniDrishti AI</strong>, <strong>SilentMic</strong>, <strong>ContentIQ</strong>, <strong>FinPulse</strong>, or his <strong>resume</strong>.' }
    ];

    function addMsg(html, side) {
      const d = document.createElement('div');
      d.className = `msg ${side}`;
      d.innerHTML = side === 'bot'
        ? `<div class="msg-avatar"><i class="fa-solid fa-wand-magic-sparkles"></i></div><div class="msg-bubble">${html}</div>`
        : `<div class="msg-bubble">${html.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>`;
      msgs.appendChild(d);
      msgs.scrollTop = msgs.scrollHeight;
    }

    function getReply(q) {
      const lower = q.toLowerCase();
      for (const r of rules) {
        if (r.keys.some(k => lower.includes(k))) return r.reply;
      }
      return 'Try asking about <strong>RescuELINK</strong>, <strong>CyberTrace</strong>, <strong>DharaniDrishti AI</strong>, <strong>SilentMic</strong>, <strong>ContentIQ</strong>, <strong>FinPulse</strong>, <strong>Origin-Flow</strong>, <strong>tech stack</strong>, or <strong>contact</strong>.';
    }

    function handleSend() {
      const val = input.value.trim();
      if (!val) return;
      addMsg(val, 'user');
      input.value = '';
      setTimeout(() => addMsg(getReply(val), 'bot'), 420);
    }

    send.addEventListener('click', handleSend);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') handleSend(); });
    chips.forEach(c => {
      c.addEventListener('click', () => {
        input.value = c.textContent;
        handleSend();
      });
    });
  }

  // ── CONTACT FORM ───────────────────────────────────────────────
  function initContact() {
    const form = document.getElementById('portfolio-contact-form');
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('form-name')?.value.trim();
        const email = document.getElementById('form-email')?.value.trim();
        const msg = document.getElementById('form-message')?.value.trim();
        if (!name || !email || !msg) {
          toast('Please fill in all fields.', 'fa-triangle-exclamation');
          return;
        }
        if (typeof confetti === 'function') {
          confetti({
            particleCount: 65,
            spread: 58,
            origin: { y: 0.78 },
            colors: ['#c83e37', '#9e2a2b', '#d29a72', '#f6f1ed']
          });
        }
        toast(`Thanks ${name} — message received!`, 'fa-paper-plane');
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

  // ── INIT ───────────────────────────────────────────────────────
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
    initSkillBars();
    initProjectFilter();
    initSkillFilter();
    initNav();
    initTilt();
    initFarmQ();
    initChat();
    initContact();
  });
})();
