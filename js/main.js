(function () {
  'use strict';

  /* ---------- Mobile menu ---------- */

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  var header = document.querySelector('.site-header');

  function closeMenu() {
    if (!nav.classList.contains('is-open')) {
      return;
    }
    nav.classList.remove('is-open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  function openMenu() {
    nav.classList.add('is-open');
    toggle.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      if (nav.classList.contains('is-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        toggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (header && !header.contains(event.target)) {
        closeMenu();
      }
    });
  }

  /* ---------- Scroll fade-in (skipped when reduced motion is set) ---------- */

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll('.section .container');
    targets.forEach(function (node) {
      node.classList.add('reveal');
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    targets.forEach(function (node) {
      observer.observe(node);
    });
  }

  /* ---------- Contact email: mailto link kept in sync with the chosen language ---------- */

  function updateEmailLink() {
    var link = document.getElementById('email-link');
    var dict = window.LANGS[window.I18N.current()];
    if (link && dict) {
      link.setAttribute('href', 'mailto:' + dict.contact.email);
    }
  }

  document.addEventListener('langchange', updateEmailLink);
  updateEmailLink();
})();
