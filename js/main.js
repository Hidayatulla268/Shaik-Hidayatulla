/**
 * MAIN CONTROLLER — Neon Matrix Theme
 * Scroll reveal, custom cursor, typing effect, skill bars,
 * skills filter, stats counter, contact form, mobile nav, card tilt
 */
(function () {
  'use strict';

  // ── SCROLL REVEAL ──────────────────────────────────────────────
  function initReveal() {
    const els = document.querySelectorAll('.fade-up');
    if (!els.length) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => obs.observe(el));
  }

  // ── TYPING EFFECT ──────────────────────────────────────────────
  class Typer {
    constructor(el, phrases, delay = 2200, typeMs = 55, delMs = 25) {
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
        wait = 300;
      }
      setTimeout(() => this.tick(), wait);
    }
  }

  // ── CUSTOM CURSOR ──────────────────────────────────────────────
  function initCursor() {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    // Hide default on desktop; show on mobile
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
    setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 350); }, 3500);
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
        const step = Math.max(1, Math.ceil(target / 30));
        const t = setInterval(() => {
          n = Math.min(n + step, target);
          el.textContent = n + suf;
          if (n >= target) clearInterval(t);
        }, 30);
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
    }, { threshold: 0.15 });
    const sec = document.getElementById('skills');
    if (sec) obs.observe(sec);
  }

  // ── SKILLS FILTER ──────────────────────────────────────────────
  function initFilter() {
    const btns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.skill-card');
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const f = btn.dataset.filter;
        cards.forEach(c => {
          c.style.display = (f === 'all' || c.dataset.category === f) ? 'flex' : 'none';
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

    // Active link tracking
    const sections = document.querySelectorAll('section[id]');
    const linkObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${e.target.id}`));
        }
      });
    }, { threshold: 0.35 });
    sections.forEach(s => linkObs.observe(s));
  }

  // ── CARD TILT ──────────────────────────────────────────────────
  function initTilt() {
    document.querySelectorAll('.project-card, .studio-panel').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `translateY(-6px) perspective(700px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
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
      'Wheat-yellow': '🌾 <strong>Wheat — Yellowing Leaves</strong><br>Likely nitrogen deficiency or early rust. Apply balanced NPK fertilizer and monitor for <em>Puccinia striiformis</em>. Ensure well-drained soil conditions.',
      'Wheat-pest': '🌾 <strong>Wheat — Pest Infestation</strong><br>Aphids or Hessian fly detected. Use neem-based biopesticide early morning. Remove heavily infested plants and maintain crop rotation.',
      'Wheat-drought': '🌾 <strong>Wheat — Drought Stress</strong><br>Trigger supplemental irrigation. Add mulch layer around base. Apply potassium foliar spray to improve drought tolerance.',
      'Tomato-yellow': '🍅 <strong>Tomato — Yellowing Leaves</strong><br>Signs of early blight or magnesium deficiency. Apply Epsom salt solution (1 tbsp/gallon) weekly. Remove affected leaves immediately.',
      'Tomato-pest': '🍅 <strong>Tomato — Pest Infestation</strong><br>Whitefly or spider mite detected. Apply insecticidal soap spray every 3 days. Use reflective mulch to repel pests.',
      'Tomato-drought': '🍅 <strong>Tomato — Drought Stress</strong><br>Tomatoes require consistent moisture. Irrigate at soil level every 2 days. Apply straw mulch to conserve moisture.',
      'Rice-yellow': '🍚 <strong>Rice — Yellowing</strong><br>Iron deficiency or bacterial leaf blight. Drain field and apply iron sulfate. Maintain proper water management throughout growth.',
      'Rice-pest': '🍚 <strong>Rice — Pest</strong><br>Brown planthopper detected. Apply granular pesticide at stem base. Encourage beneficial insects by reducing broad-spectrum pesticide use.',
      'Rice-drought': '🍚 <strong>Rice — Drought</strong><br>Immediately re-flood paddy if possible. Switch to alternate wetting-drying protocol. Prioritize irrigation during heading stage.',
      'Cotton-yellow': '🪴 <strong>Cotton — Yellowing</strong><br>Fusarium wilt or micronutrient deficiency. Apply zinc sulfate foliar spray. Test soil pH and adjust to 6.0–7.0.',
      'Cotton-pest': '🪴 <strong>Cotton — Pest</strong><br>Bollworm or aphid pressure. Deploy pheromone traps. Apply Bt-based bioinsecticide during early larval stage.',
      'Cotton-drought': '🪴 <strong>Cotton — Drought</strong><br>Cotton is sensitive at flowering. Deep irrigation immediately. Apply potassium-rich fertilizer to boost stress tolerance.',
    };

    btn.addEventListener('click', () => {
      const symptomMap = { yellow: 'yellow', pest: 'pest', drought: 'drought' };
      const key = `${activeCrop}-${symptomMap[sel.value]}`;
      const ans = responses[key];
      btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> <span>Analyzing...</span>';
      btn.disabled = true;
      out.innerHTML = '';

      setTimeout(() => {
        btn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> <span>Run AI Diagnosis</span>';
        btn.disabled = false;
        out.innerHTML = ans || `<strong>Diagnosis ready!</strong><br>Crop: ${activeCrop} | Symptom analyzed. Consult a local agronomist for field-specific treatments.`;
      }, 900);
    });
  }

  // ── AI CHAT DEMO ───────────────────────────────────────────────
  function initChat() {
    const msgs = document.getElementById('ai-chat-messages');
    const input = document.getElementById('ai-chat-input');
    const send = document.getElementById('ai-chat-send');
    const chips = document.querySelectorAll('.prompt-chip');
    if (!msgs || !input || !send) return;

    const db = {
      'farm': 'Farm-Q is an AI-powered agriculture assistant that uses the Google Gemini API to provide real-time crop diagnoses and treatment recommendations. Farmers select their crop type and symptoms to get instant, AI-generated advice. 🌾',
      'skill': 'Shaik is skilled in: Python, JavaScript, HTML/CSS, Google Gemini API, Multi-Agent AI Systems, LangChain, Streamlit, REST API design, Three.js, Git/GitHub, and cloud deployment. 💻',
      'contact': 'You can reach Shaik at hidayatullashaik268@gmail.com or on GitHub at github.com/Hidayatulla268. He\'s open to full-stack and AI engineering roles! 📬',
      'project': 'Shaik built: Farm-Q (AI crop diagnosis), Multi-Agent Debate system (anti-hallucination), Indian Election Assistant, VVITU Portal, and an AI For Beginners curriculum. 🚀',
      'hello': 'Hello! 👋 I\'m Shaik\'s AI assistant. I can tell you about his projects, skills, or how to contact him. What would you like to know?',
      'who': 'Shaik Hidayatulla is a Full-Stack Software Engineer and AI Developer from Andhra Pradesh, India. He specializes in building AI-powered web applications using cutting-edge LLMs. 🤖',
    };

    function addMsg(text, side) {
      const d = document.createElement('div');
      d.className = `msg ${side}`;
      d.innerHTML = side === 'bot'
        ? `<div class="msg-avatar"><i class="fa-solid fa-sparkles"></i></div><div class="msg-bubble">${text}</div>`
        : `<div class="msg-bubble">${text}</div>`;
      msgs.appendChild(d);
      msgs.scrollTop = msgs.scrollHeight;
    }

    function getBotReply(q) {
      const lower = q.toLowerCase();
      for (const [k, v] of Object.entries(db)) {
        if (lower.includes(k)) return v;
      }
      return 'Great question! Shaik focuses on Full-Stack development and AI systems. Try asking about "Farm-Q", "skills", "projects", or "contact". 😊';
    }

    function handleSend() {
      const val = input.value.trim();
      if (!val) return;
      addMsg(val, 'user');
      input.value = '';
      setTimeout(() => addMsg(getBotReply(val), 'bot'), 550);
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
    if (!form) return;

    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('form-name')?.value.trim();
      const email = document.getElementById('form-email')?.value.trim();
      const msg = document.getElementById('form-message')?.value.trim();
      if (!name || !email || !msg) { toast('Please fill all fields.', 'fa-triangle-exclamation'); return; }
      if (typeof confetti === 'function') {
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.75 }, colors: ['#00e5a0', '#5b5fff', '#00c2ff'] });
      }
      toast(`Thanks ${name}! I'll get back to you soon. 🚀`, 'fa-paper-plane');
      form.reset();
    });

    document.querySelectorAll('.copy-email-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        navigator.clipboard.writeText('hidayatullashaik268@gmail.com')
          .then(() => toast('Email copied!', 'fa-copy'));
      });
    });
  }

  // ── INIT ───────────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    const typingEl = document.getElementById('hero-typing-text');
    if (typingEl) new Typer(typingEl, [
      'Full-Stack Software Engineer',
      'AI Systems & LLM Architect',
      'Multi-Agent AI Engineer',
      'Modern Web Application Builder'
    ]);

    initReveal();
    initCursor();
    initStats();
    initSkillBars();
    initFilter();
    initNav();
    initTilt();
    initFarmQ();
    initChat();
    initContact();
  });
})();
