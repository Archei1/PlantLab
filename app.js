'use strict';

/* ── Nav: sticky on scroll ─────────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('stuck', window.scrollY > 70);
}, { passive: true });

/* ── Mobile burger ──────────────────────────────────────── */
const burger   = document.getElementById('navBurger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  burger.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

/* ── Scroll-reveal ──────────────────────────────────────── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ── Menu row hover — expand desc on mobile tap ─────────── */
if (window.matchMedia('(hover: none)').matches) {
  document.querySelectorAll('.menu-row').forEach(row => {
    row.addEventListener('click', () => row.classList.toggle('expanded'));
  });
}

/* ── Food slider (auto-advance every 20 s) ──────────────── */
(function () {
  const slides   = document.querySelectorAll('.slide');
  const dots     = document.querySelectorAll('.dot');
  const progress = document.getElementById('sliderProgress');
  if (slides.length < 2) return;

  const INTERVAL = 20000;
  let current = 0;
  let timer;

  function resetKenBurns() {
    slides.forEach(slide => {
      const img = slide.querySelector('img');
      if (!img) return;
      img.style.animation = 'none';
      void img.offsetWidth;
      img.style.animation = '';
    });
  }

  function animateProgress() {
    if (!progress) return;
    progress.style.transition = 'none';
    progress.style.width = '0%';
    void progress.offsetWidth;
    progress.style.transition = `width ${INTERVAL}ms linear`;
    progress.style.width = '100%';
  }

  function goTo(n) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
    resetKenBurns();
    animateProgress();
  }

  function start() {
    clearInterval(timer);
    animateProgress();
    timer = setInterval(() => goTo(current + 1), INTERVAL);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goTo(i); start(); });
  });

  start();
}());
