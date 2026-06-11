/* ============================================================
   A. Srinu Babu — Portfolio Script (vanilla JS)
   ============================================================ */

(() => {
  'use strict';

  /* ---------- THEME TOGGLE ---------- */
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const saved = localStorage.getItem('asb-theme');
  if (saved === 'light') root.setAttribute('data-theme', 'light');
  themeBtn?.addEventListener('click', () => {
    const isLight = root.getAttribute('data-theme') === 'light';
    if (isLight) { root.removeAttribute('data-theme'); localStorage.setItem('asb-theme', 'dark'); }
    else { root.setAttribute('data-theme', 'light'); localStorage.setItem('asb-theme', 'light'); }
  });

  /* ---------- MOBILE NAV ---------- */
  const burger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  burger?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  });
  navLinks?.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    })
  );

  /* ---------- NAV SCROLLED + ACTIVE LINK ---------- */
  const nav = document.getElementById('nav');
  const sections = [...document.querySelectorAll('main section[id]')];
  const linkMap = new Map(
    [...document.querySelectorAll('.nav-links a')].map(a => [a.getAttribute('href').slice(1), a])
  );
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
    document.getElementById('toTop').classList.toggle('show', window.scrollY > 600);
    let current = sections[0]?.id;
    for (const s of sections) {
      if (s.getBoundingClientRect().top <= 120) current = s.id;
    }
    linkMap.forEach((a, id) => a.classList.toggle('active', id === current));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- BACK TO TOP ---------- */
  document.getElementById('toTop')?.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
  );

  /* ---------- TYPING ANIMATION ---------- */
  const phrases = [
    'Data Analyst',
    'Power BI Developer',
    'Python Developer',
    'SQL Developer',
    'Data Science Enthusiast',
    'Machine Learning Enthusiast',
  ];
  const typedEl = document.getElementById('typed');
  let pi = 0, ci = 0, deleting = false;
  const tick = () => {
    if (!typedEl) return;
    const word = phrases[pi];
    typedEl.textContent = word.slice(0, ci);
    if (!deleting && ci < word.length) { ci++; setTimeout(tick, 80); }
    else if (deleting && ci > 0) { ci--; setTimeout(tick, 40); }
    else {
      deleting = !deleting;
      if (!deleting) pi = (pi + 1) % phrases.length;
      setTimeout(tick, deleting ? 1400 : 200);
    }
  };
  tick();

  /* ---------- REVEAL ON SCROLL ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        // animate any internal tracks
        e.target.querySelectorAll('.track').forEach(t => t.classList.add('animated'));
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  // Trigger skill grids/track sections by their wrapping sections too
  document.querySelectorAll('.skills-grid, .academics-grid').forEach(el => {
    const trackIO = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.track').forEach(t => t.classList.add('animated'));
          trackIO.unobserve(e.target);
        }
      });
    }, { threshold: 0.2 });
    trackIO.observe(el);
  });

  /* ---------- ANIMATED COUNTERS ---------- */
  const counters = document.querySelectorAll('[data-count]');
  const cIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.count);
      const isFloat = String(target).includes('.');
      const dur = 1400;
      const start = performance.now();
      const suffix = el.querySelector('span')?.outerHTML || '';
      const step = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        el.innerHTML = (isFloat ? val.toFixed(2) : Math.floor(val)) + suffix;
        if (p < 1) requestAnimationFrame(step);
        else el.innerHTML = (isFloat ? target.toFixed(2) : target) + suffix;
      };
      requestAnimationFrame(step);
      cIO.unobserve(el);
    });
  }, { threshold: 0.4 });
  counters.forEach(c => cIO.observe(c));

  /* ---------- SKILL FILTERS ---------- */
  const skillChips = document.querySelectorAll('.filters .chip[data-filter]');
  skillChips.forEach(c => c.addEventListener('click', () => {
    skillChips.forEach(x => x.classList.remove('active'));
    c.classList.add('active');
    const f = c.dataset.filter;
    document.querySelectorAll('#skillsGrid .skill').forEach(s => {
      s.classList.toggle('hidden', !(f === 'all' || s.dataset.cat === f));
    });
  }));

  /* ---------- CERTIFICATION FILTER + SEARCH ---------- */
  const certChips = document.querySelectorAll('.chip[data-cert]');
  const certSearch = document.getElementById('certSearch');
  const certs = document.querySelectorAll('#certGrid .cert');
  let certCat = 'all';
  const applyCert = () => {
    const q = (certSearch?.value || '').toLowerCase().trim();
    certs.forEach(c => {
      const matchCat = certCat === 'all' || c.dataset.cat === certCat;
      const matchQ = !q || c.dataset.title.toLowerCase().includes(q);
      c.classList.toggle('hidden', !(matchCat && matchQ));
    });
  };
  certChips.forEach(c => c.addEventListener('click', () => {
    certChips.forEach(x => x.classList.remove('active'));
    c.classList.add('active');
    certCat = c.dataset.cert;
    applyCert();
  }));
  certSearch?.addEventListener('input', applyCert);

  /* ---------- CERT MODAL ---------- */
const modal = document.getElementById('certModal');

certs.forEach(cert => {

    cert.addEventListener('click', () => {

        const pdfFile = cert.dataset.file;

        if(pdfFile){
            window.open(pdfFile, '_blank');
        }

    });

});

  /* ---------- CONTACT FORM VALIDATION ---------- */
  const form = document.getElementById('contactForm');
  const toast = document.getElementById('toast');
  const showToast = (msg, ok = true) => {
    toast.textContent = msg;
    toast.style.borderColor = ok ? 'rgba(34,197,94,.5)' : 'rgba(239,68,68,.5)';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3200);
  };
  const setError = (name, msg) => {
    const el = form.querySelector(`.error[data-for="${name}"]`);
    if (el) el.textContent = msg || '';
  };
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    let ok = true;
    const name = (fd.get('name') || '').toString().trim();
    const email = (fd.get('email') || '').toString().trim();
    const subject = (fd.get('subject') || '').toString().trim();
    const message = (fd.get('message') || '').toString().trim();
    setError('name'); setError('email'); setError('subject'); setError('message');

    if (name.length < 2) { setError('name', 'Please enter your full name.'); ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('email', 'Enter a valid email.'); ok = false; }
    if (subject.length < 3) { setError('subject', 'Subject is too short.'); ok = false; }
    if (message.length < 10) { setError('message', 'Message must be at least 10 characters.'); ok = false; }

    if (!ok) { showToast('Please fix the highlighted fields.', false); return; }
    showToast('Message sent! I will get back to you soon.', true);
    form.reset();
  });

  /* ---------- FOOTER YEAR ---------- */
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
