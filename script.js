document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Sticky Nav on Scroll ---------- */
  const nav = document.getElementById('nav');
  const toTop = document.getElementById('toTop');

  const onScroll = () => {
    const scrolled = window.scrollY > 40;
    nav.classList.toggle('is-scrolled', scrolled);
    toTop.classList.toggle('is-visible', window.scrollY > 600);
    updateActiveLink();
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Mobile Nav Toggle ---------- */
  const burger = document.getElementById('navBurger');
  const navLinksWrap = document.getElementById('navLinks');

  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    burger.classList.toggle('is-open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Active Nav Link on Scroll ---------- */
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const navLinkEls = Array.from(document.querySelectorAll('.nav__link'));

  function updateActiveLink(){
    const scrollPos = window.scrollY + 140;
    let currentId = null;
    sections.forEach(sec => {
      if (scrollPos >= sec.offsetTop) currentId = sec.id;
    });
    navLinkEls.forEach(link => {
      const match = link.getAttribute('href') === `#${currentId}`;
      link.classList.toggle('is-active', match);
    });
  }

  /* ---------- Scroll Reveal Animations ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('is-visible'), (i % 6) * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Testimonial Dots (mobile) ---------- */
  const track = document.getElementById('testimonialTrack');
  const dotsWrap = document.getElementById('testimonialDots');

  if (track && dotsWrap) {
    const cards = Array.from(track.children);

    const buildDots = () => {
      dotsWrap.innerHTML = '';
      const isMobile = window.matchMedia('(max-width: 760px)').matches;
      dotsWrap.style.display = isMobile ? 'flex' : 'none';
      if (!isMobile) return;

      cards.forEach((card, i) => {
        const dot = document.createElement('button');
        dot.setAttribute('aria-label', `Bewertung ${i + 1} anzeigen`);
        if (i === 0) dot.classList.add('is-active');
        dot.addEventListener('click', () => {
          card.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
        });
        dotsWrap.appendChild(dot);
      });
    };

    buildDots();
    window.addEventListener('resize', buildDots);

    track.addEventListener('scroll', () => {
      const dots = Array.from(dotsWrap.children);
      if (!dots.length) return;
      const trackCenter = track.scrollLeft + track.clientWidth / 2;
      let closest = 0;
      let closestDist = Infinity;
      cards.forEach((card, i) => {
        const dist = Math.abs((card.offsetLeft + card.clientWidth / 2) - trackCenter);
        if (dist < closestDist) { closestDist = dist; closest = i; }
      });
      dots.forEach((d, i) => d.classList.toggle('is-active', i === closest));
    }, { passive: true });
  }

  /* ---------- Contact Form Validation ---------- */
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  if (form) {
    const validators = {
      name: (v) => v.trim().length >= 2 || 'Bitte geben Sie Ihren Namen ein.',
      email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
      message: (v) => v.trim().length >= 10 || 'Ihre Nachricht sollte mindestens 10 Zeichen enthalten.'
    };

    function validateField(field) {
      const name = field.name;
      if (!validators[name]) return true;
      const result = validators[name](field.value);
      const errorEl = form.querySelector(`[data-error-for="${name}"]`);
      const fieldWrap = field.closest('.field');

      if (result === true) {
        if (errorEl) errorEl.textContent = '';
        if (fieldWrap) fieldWrap.classList.remove('has-error');
        return true;
      } else {
        if (errorEl) errorEl.textContent = result;
        if (fieldWrap) fieldWrap.classList.add('has-error');
        return false;
      }
    }

    ['name', 'email', 'message'].forEach(id => {
      const field = document.getElementById(id);
      if (field) field.addEventListener('blur', () => validateField(field));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      ['name', 'email', 'message'].forEach(id => {
        const field = document.getElementById(id);
        if (field && !validateField(field)) valid = false;
      });

      if (!valid) {
        successMsg.classList.remove('is-visible');
        return;
      }

      successMsg.classList.add('is-visible');
      form.reset();
      setTimeout(() => successMsg.classList.remove('is-visible'), 6000);
    });
  }

  /* ---------- Footer Year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
