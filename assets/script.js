/* ===== 赛博智谷 Cyber Wisdom Valley - Shared Scripts ===== */

(function () {
  'use strict';

  // ===== Language System =====
  const LANG_KEY = 'cyber-wisdom-valley-lang';
  let currentLang = localStorage.getItem(LANG_KEY) || 'cn';

  function applyLanguage(lang) {
    document.documentElement.setAttribute('data-lang', lang);
    currentLang = lang;
    localStorage.setItem(LANG_KEY, lang);

    // Update toggle button text
    const toggle = document.getElementById('lang-toggle');
    if (toggle) {
      toggle.textContent = lang === 'cn' ? 'English' : '中文';
    }

    // Update mobile toggle
    const mobileToggle = document.getElementById('lang-toggle-mobile');
    if (mobileToggle) {
      mobileToggle.textContent = lang === 'cn' ? 'English' : '中文';
    }
  }

  function toggleLanguage() {
    const next = currentLang === 'cn' ? 'en' : 'cn';
    applyLanguage(next);
  }

  // Expose to window
  window.toggleLanguage = toggleLanguage;

  // Apply saved language on load
  applyLanguage(currentLang);

  // ===== Mobile Menu =====
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      const isOpen = mobileMenu.classList.contains('mobile-menu-open');
      if (isOpen) {
        mobileMenu.classList.remove('mobile-menu-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      } else {
        mobileMenu.classList.add('mobile-menu-open');
        menuToggle.setAttribute('aria-expanded', 'true');
      }
    });

    // Close menu on link click
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('mobile-menu-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ===== Intersection Observer for Fade-In =====
  function initFadeIn() {
    const elements = document.querySelectorAll('.fade-in');
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  // ===== Counter Animation =====
  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (counters.length === 0) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-counter'), 10);
            const suffix = el.getAttribute('data-suffix') || '';
            const duration = 2000;
            const start = performance.now();

            function updateCounter(now) {
              const elapsed = now - start;
              const progress = Math.min(elapsed / duration, 1);
              // Ease out cubic
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = Math.floor(eased * target);
              el.textContent = current + suffix;
              if (progress < 1) {
                requestAnimationFrame(updateCounter);
              } else {
                el.textContent = target + suffix;
              }
            }

            requestAnimationFrame(updateCounter);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(function (el) {
      observer.observe(el);
    });
  }

  // ===== Init on DOM Ready =====
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initFadeIn();
      initCounters();
    });
  } else {
    initFadeIn();
    initCounters();
  }

  // ===== Re-init on dynamic content (for future use) =====
  window.reinitAnimations = function () {
    initFadeIn();
    initCounters();
  };

})();
