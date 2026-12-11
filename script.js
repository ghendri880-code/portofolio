const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

// Navbar: bayangan saat di-scroll
const nav = $('#nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// Menu mobile
const links = $('#links');
$('#menuBtn').addEventListener('click', () => links.classList.toggle('open'));
$$('#links a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

// Menu aktif sesuai section yang sedang dilihat
const spy = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    $$('#links a').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' });
$$('header[id], section[id]').forEach(s => spy.observe(s));

// Efek mengetik peran
const roles = ['Quality Control Specialist', 'Root Cause Analyst', 'Inspektor Dimensi & Visual'];
const roleEl = $('#role');
let roleIndex = 0, charIndex = 0, deleting = false;

function typeRole() {
  const word = roles[roleIndex];
  roleEl.textContent = word.slice(0, charIndex);
  let delay = deleting ? 40 : 90;

  if (!deleting && charIndex === word.length) {
    deleting = true;
    delay = 1600;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  } else {
    charIndex += deleting ? -1 : 1;
  }
  setTimeout(typeRole, delay);
}
typeRole();

// Angka statistik yang bergerak naik
const counter = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count);
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / 1400, 1);
      el.textContent = Math.round(target * progress);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    counter.unobserve(el);
  });
}, { threshold: 0.6 });
$$('[data-count]').forEach(el => counter.observe(el));

// Animasi muncul saat di-scroll
const reveal = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      reveal.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
$$('.reveal').forEach(el => reveal.observe(el));

// Cahaya mengikuti kursor pada card
$$('.spot').forEach(card => {
  card.addEventListener('mousemove', e => {
    const box = card.getBoundingClientRect();
    card.style.setProperty('--x', (e.clientX - box.left) + 'px');
    card.style.setProperty('--y', (e.clientY - box.top) + 'px');
  });
});

// Tahun otomatis di footer
$('#year').textContent = new Date().getFullYear();