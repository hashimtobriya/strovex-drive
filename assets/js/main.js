/* ========== STROVEX DRIVE — MAIN JS ========== */

// Navbar
const nav = document.querySelector('.nav');
const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 30);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuBtn.innerHTML = open ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    document.body.style.overflow = open ? 'hidden' : '';
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    document.body.style.overflow = '';
  }));
}

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// FAQ
document.querySelectorAll('.faq-q').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.closest('.faq');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq').forEach(f => f.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// Speedometer count-up + needle + rpm
function animateSpeedo(el, target, duration = 1800) {
  if (!el) return;
  const start = performance.now();
  const step = now => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased);
    const ring = el.closest('.speedo-wrap')?.querySelector('.speedo-dial');
    if (ring) ring.style.setProperty('--p', (target * eased / 200).toFixed(2));
    const needle = el.closest('.speedo-wrap')?.querySelector('.speedo-needle');
    if (needle) needle.style.setProperty('--p', (target * eased / 200).toFixed(2));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
window.addEventListener('load', () => {
  document.querySelectorAll('[data-count]').forEach(el => animateSpeedo(el, +el.dataset.count));
});

// Theme switcher
const themes = {
  obsidian: { accent: '#FF8243', accent2: '#ff5e1a', name: 'OBSIDIAN' },
  titanium: { accent: '#9CA3AF', accent2: '#6b7280', name: 'TITANIUM' },
  aurora:   { accent: '#818CF8', accent2: '#6366f1', name: 'AURORA' },
  ember:    { accent: '#F87171', accent2: '#ef4444', name: 'EMBER' }
};
document.querySelectorAll('.theme-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.theme-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const key = tab.dataset.theme;
    const theme = themes[key];
    if (!theme) return;
    document.documentElement.style.setProperty('--accent', theme.accent);
    document.documentElement.style.setProperty('--accent-2', theme.accent2);
    document.documentElement.style.setProperty('--accent-glow', theme.accent + '66');
    const preview = document.querySelector('.theme-preview');
    if (preview) {
      preview.classList.add('flip');
      setTimeout(() => preview.classList.remove('flip'), 240);
    }
    const nameEl = document.getElementById('themeName');
    if (nameEl) nameEl.textContent = theme.name;
  });
});

// Day/Night toggle
document.querySelectorAll('.toggle').forEach(t => {
  t.addEventListener('click', () => {
    t.classList.toggle('on');
    document.documentElement.classList.toggle('day-mode');
  });
});

// Early access
document.querySelectorAll('[data-early-access]').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    alert('Early Access registration is not yet open.\n\nSTROVEX DRIVE is currently in development.\nOfficial registration will launch with Phase 01.');
  });
});

// Smooth anchor
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#' || id.length < 2) return;
    const target = document.querySelector(id);
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// Parallax glows
const glow1 = document.querySelector('.hero-glow.g1');
const glow2 = document.querySelector('.hero-glow.g2');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (glow1) glow1.style.transform = `translate(0, ${y * 0.15}px)`;
  if (glow2) glow2.style.transform = `translate(0, ${-y * 0.1}px)`;
}, { passive: true });

// Particles (hero)

const heroBg = document.querySelector('.hero-bg');
if (heroBg) {
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (6 + Math.random() * 8) + 's';
    p.style.animationDelay = (-Math.random() * 10) + 's';
    p.style.opacity = 0.15 + Math.random() * 0.4;
    heroBg.appendChild(p);
  }
}
