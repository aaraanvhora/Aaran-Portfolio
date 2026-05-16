/**
 * Aaran Vhora — Portfolio Scripts
 */

(function () {
  'use strict';

  /* ---- DOM References ---- */
  const preloader = document.getElementById('preloader');
  const header = document.getElementById('header');
  const navMenu = document.getElementById('nav-menu');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.querySelectorAll('.nav-link');
  const typingEl = document.getElementById('typing-text');
  const revealEls = document.querySelectorAll('.reveal');
  const skillCards = document.querySelectorAll('.skill-card');
  const statNumbers = document.querySelectorAll('.stat-number');
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const backToTop = document.getElementById('back-to-top');
  const yearEl = document.getElementById('year');

  /* ---- Preloader ---- */
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader?.classList.add('hidden');
      document.body.classList.remove('no-scroll');
    }, 800);
  });

  document.body.classList.add('no-scroll');

  /* ---- Typing Animation ---- */
  const phrases = [
    'Frontend Developer | BSc IT Graduate',
    'Building Responsive Web Experiences',
    'Passionate About Clean Code & UI'
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingDelay = 80;

  function type() {
    if (!typingEl) return;

    const current = phrases[phraseIndex];

    if (isDeleting) {
      typingEl.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      typingDelay = 35;
    } else {
      typingEl.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      typingDelay = 70;
    }

    if (!isDeleting && charIndex === current.length) {
      isDeleting = true;
      typingDelay = 2200;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingDelay = 500;
    }

    setTimeout(type, typingDelay);
  }

  setTimeout(type, 1200);

  /* ---- Sticky Header ---- */
  function handleScroll() {
    const scrollY = window.scrollY;

    header?.classList.toggle('scrolled', scrollY > 50);
    backToTop?.classList.toggle('visible', scrollY > 400);
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ---- Mobile Navigation ---- */
  function closeMenu() {
    navMenu?.classList.remove('open');
    navToggle?.classList.remove('active');
    document.body.classList.remove('no-scroll');
  }

  navToggle?.addEventListener('click', () => {
    const isOpen = navMenu?.classList.toggle('open');
    navToggle?.classList.toggle('active');
    document.body.classList.toggle('no-scroll', isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (e) => {
    if (
      navMenu?.classList.contains('open') &&
      !navMenu.contains(e.target) &&
      !navToggle?.contains(e.target)
    ) {
      closeMenu();
    }
  });

  /* ---- Active Nav Link on Scroll ---- */
  const sections = document.querySelectorAll('section[id]');

  function setActiveNav() {
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', setActiveNav, { passive: true });

  /* ---- Scroll Reveal ---- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, i * 80);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  /* ---- Skill Bar Animation ---- */
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const card = entry.target;
          const percent = card.dataset.skill || 0;
          const fill = card.querySelector('.skill-fill');
          card.classList.add('animated');
          if (fill) {
            fill.style.width = `${percent}%`;
          }
          skillObserver.unobserve(card);
        }
      });
    },
    { threshold: 0.3 }
  );

  skillCards.forEach((card) => skillObserver.observe(card));

  /* ---- Counter Animation ---- */
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach((el) => counterObserver.observe(el));

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10) || 0;
    const duration = 1500;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  /* ---- Contact Form (Frontend Only) ---- */
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');
    const fields = [name, email, subject, message];

    let valid = true;
    fields.forEach((field) => {
      field?.classList.remove('error');
      if (!field?.value.trim()) {
        field?.classList.add('error');
        valid = false;
      }
    });

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailPattern.test(email.value.trim())) {
      email.classList.add('error');
      valid = false;
    }

    if (!valid) {
      formStatus.textContent = 'Please fill in all fields correctly.';
      formStatus.className = 'form-status error';
      return;
    }

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

    setTimeout(() => {
      formStatus.textContent = 'Thank you! Your message has been received. I\'ll get back to you soon.';
      formStatus.className = 'form-status success';
      contactForm.reset();
      fields.forEach((f) => f?.classList.remove('error'));
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHTML;
    }, 1500);
  });

  /* ---- Back to Top ---- */
  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---- Footer Year ---- */
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Smooth anchor offset for fixed header ---- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
})();
