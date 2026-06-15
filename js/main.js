/* ==========================================
   串焼ダイニング くぅ — Main JavaScript
   ========================================== */

(function () {
  'use strict';

  // ---- DOM refs ----
  const header    = document.getElementById('site-header');
  const hamburger = document.getElementById('hamburger');
  const nav       = document.getElementById('site-nav');
  const backToTop = document.getElementById('back-to-top');
  const navLinks  = document.querySelectorAll('.nav-link');

  // ==========================================
  // About Slideshow (5秒切り替え)
  // ==========================================
  (function initSlideshow() {
    const slides = document.querySelectorAll('.slide-img');
    if (!slides.length) return;
    let current = 0;

    function nextSlide() {
      slides[current].classList.remove('slide-img--active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('slide-img--active');
    }

    setInterval(nextSlide, 5000);
  })();

  // ==========================================
  // Header scroll effect
  // ==========================================
  function onScroll() {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Back to top visibility
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // initial call

  // ==========================================
  // Hamburger menu
  // ==========================================
  function toggleNav(open) {
    const isOpen = open !== undefined ? open : hamburger.getAttribute('aria-expanded') !== 'true';
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    hamburger.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
    if (isOpen) {
      nav.classList.add('open');
      document.body.style.overflow = 'hidden';
    } else {
      nav.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  hamburger.addEventListener('click', function () {
    toggleNav();
  });

  // Close nav when a link is clicked
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      toggleNav(false);
    });
  });

  // Close nav when clicking outside
  document.addEventListener('click', function (e) {
    if (
      nav.classList.contains('open') &&
      !nav.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      toggleNav(false);
    }
  });

  // Close nav on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      toggleNav(false);
      hamburger.focus();
    }
  });

  // ==========================================
  // Back to top
  // ==========================================
  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ==========================================
  // Smooth scroll for anchor links
  // (補完: href="#..." リンクのスムーズスクロール)
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerH = header.offsetHeight;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - headerH;
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    });
  });

  // ==========================================
  // Fade-in on scroll (Intersection Observer)
  // ==========================================
  const fadeEls = document.querySelectorAll(
    '.section-header, .about-grid, .menu-card, .info-wrap, .map-wrap, .reservation-card'
  );

  fadeEls.forEach(function (el) {
    el.classList.add('fade-in');
  });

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
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    fadeEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show all immediately
    fadeEls.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // ==========================================
  // Active nav link highlight on scroll
  // ==========================================
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    const scrollPos = window.scrollY + header.offsetHeight + 40;
    let currentId = '';

    sections.forEach(function (section) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === '#' + currentId) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

})();
