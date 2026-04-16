/* ============================================================
   Daisy's Authentic Jamaican Restaurant – Main JS
   ============================================================ */

(function () {
  'use strict';

  /* ---- Sticky nav: add .scrolled class on scroll ---- */
  const header = document.getElementById('site-header');

  function handleScroll() {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run on load


  /* ---- Mobile nav toggle ---- */
  const navToggle = document.getElementById('nav-toggle');
  const navLinks  = document.getElementById('nav-links');

  navToggle.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
    // Animate hamburger → X
    const spans = navToggle.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.cssText = 'transform: rotate(45deg) translate(5px, 5px);';
      spans[1].style.cssText = 'opacity: 0;';
      spans[2].style.cssText = 'transform: rotate(-45deg) translate(5px, -5px);';
    } else {
      spans.forEach(s => (s.style.cssText = ''));
    }
  });

  // Close nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      navToggle.querySelectorAll('span').forEach(s => (s.style.cssText = ''));
    });
  });

  // Close nav when clicking outside
  document.addEventListener('click', function (e) {
    if (!header.contains(e.target)) {
      navLinks.classList.remove('open');
      navToggle.querySelectorAll('span').forEach(s => (s.style.cssText = ''));
    }
  });


  /* ---- Active nav link on scroll ---- */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  function setActiveNavLink() {
    let current = '';
    const scrollY = window.scrollY + 120;

    sections.forEach(function (section) {
      if (section.offsetTop <= scrollY) {
        current = section.getAttribute('id');
      }
    });

    navAnchors.forEach(function (a) {
      a.classList.remove('active-link');
      if (a.getAttribute('href') === '#' + current) {
        a.classList.add('active-link');
      }
    });
  }

  window.addEventListener('scroll', setActiveNavLink, { passive: true });


  /* ---- Menu tabs ---- */
  const tabBtns  = document.querySelectorAll('.tab-btn');
  const menuGrids = document.querySelectorAll('.menu-grid');

  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = btn.dataset.tab;

      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      menuGrids.forEach(function (grid) {
        if (grid.id === 'tab-' + target) {
          grid.classList.add('active');
        } else {
          grid.classList.remove('active');
        }
      });
    });
  });


  /* ---- Intersection Observer: fade-in on scroll ---- */
  const fadeTargets = document.querySelectorAll(
    '.menu-card, .about-grid, .contact-grid, .section-header, .gallery-item, .info-block'
  );

  fadeTargets.forEach(el => el.classList.add('fade-in'));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    fadeTargets.forEach(el => observer.observe(el));
  } else {
    // Fallback: show everything
    fadeTargets.forEach(el => el.classList.add('visible'));
  }


  /* ---- Contact form ---- */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name    = document.getElementById('name').value.trim();
      const email   = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        // Simple inline validation
        [
          { el: document.getElementById('name'),    val: name },
          { el: document.getElementById('email'),   val: email },
          { el: document.getElementById('message'), val: message },
        ].forEach(function ({ el, val }) {
          if (!val) {
            el.style.borderColor = '#e63946';
            el.addEventListener('input', function () {
              el.style.borderColor = '';
            }, { once: true });
          }
        });
        return;
      }

      // Simulate successful submission
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      submitBtn.textContent = 'Sending…';
      submitBtn.disabled = true;

      setTimeout(function () {
        contactForm.reset();
        submitBtn.textContent = 'Send Message';
        submitBtn.disabled = false;
        formSuccess.style.display = 'block';
        setTimeout(function () {
          formSuccess.style.display = 'none';
        }, 5000);
      }, 900);
    });
  }


  /* ---- Smooth scroll offset for fixed header ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - (window.innerWidth <= 768 ? 64 : 80);
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* ---- Current year in footer (no hardcoding) ---- */
  const yearEl = document.querySelector('.footer-copy');
  if (yearEl) {
    yearEl.innerHTML = yearEl.innerHTML.replace(
      /\d{4}/,
      new Date().getFullYear()
    );
  }

})();
