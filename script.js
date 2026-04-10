/* ============================================================
   THE HAIR ENGINEER — script.js
   ============================================================ */

(function () {
  'use strict';

  /* ==================== SLIDING NAV PILL ==================== */
  const navLinks = document.getElementById('navLinks');
  const navPill  = document.getElementById('navPill');

  if (navLinks && navPill) {
    const links = navLinks.querySelectorAll('a');

    function movePillTo(el) {
      const navRect  = navLinks.getBoundingClientRect();
      const elRect   = el.getBoundingClientRect();
      navPill.style.left  = (elRect.left - navRect.left - 5) + 'px';
      navPill.style.width = (elRect.width + 10) + 'px';
    }

    links.forEach(link => {
      link.addEventListener('mouseenter', function () {
        movePillTo(link);
        navPill.style.opacity = '1';
      });
    });

    navLinks.addEventListener('mouseleave', function () {
      navPill.style.opacity = '0';
    });
  }

  /* ==================== NAVBAR SCROLL ==================== */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  /* ==================== MOBILE MENU ==================== */
  const hamburger = document.getElementById('navHamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-menu a');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
    mobileLinks.forEach(link => {
      link.addEventListener('click', function () {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ==================== THEME TOGGLE ==================== */
  const themeToggle = document.querySelectorAll('.theme-toggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  const savedTheme = localStorage.getItem('the-hair-engineer-theme');

  function applyTheme(theme) {
    document.body.classList.toggle('light-theme', theme === 'light');
    localStorage.setItem('the-hair-engineer-theme', theme);
  }

  // On load
  if (savedTheme) {
    applyTheme(savedTheme);
  } else {
    applyTheme(prefersDark.matches ? 'dark' : 'light');
  }

  themeToggle.forEach(btn => {
    btn.addEventListener('click', function () {
      const isLight = document.body.classList.contains('light-theme');
      applyTheme(isLight ? 'dark' : 'light');
    });
  });

  /* ==================== REVEAL ON SCROLL ==================== */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => observer.observe(el));
  }

  /* ==================== FAQ ACCORDION ==================== */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-q');
    if (btn) {
      btn.addEventListener('click', function () {
        const isOpen = item.classList.contains('open');
        faqItems.forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    }
  });

  /* ==================== TESTIMONIAL CAROUSEL ==================== */
  const track = document.querySelector('.testi-track');
  const dots = document.querySelectorAll('.testi-dot');

  if (track && dots.length) {
    function updateDots() {
      const cards = track.querySelectorAll('.testi-card');
      const scrollLeft = track.scrollLeft;
      const cardWidth = track.scrollWidth / cards.length;
      const active = Math.round(scrollLeft / cardWidth);
      dots.forEach((d, i) => d.classList.toggle('active', i === active));
    }

    track.addEventListener('scroll', updateDots, { passive: true });
    dots[0].classList.add('active');

    dots.forEach((dot, i) => {
      dot.addEventListener('click', function () {
        const cards = track.querySelectorAll('.testi-card');
        if (cards[i]) {
          cards[i].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
        }
      });
    });
  }

  /* ==================== BOOKING FORM → WHATSAPP ==================== */
  const bookingForm = document.getElementById('bookingForm');
  const flashMessage = document.getElementById('flashMessage');

  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name     = (document.getElementById('bookName')?.value || '').trim();
      const location = (document.getElementById('bookLocation')?.value || '').trim();
      const service  = (document.getElementById('bookService')?.value || '').trim();
      const datetime = (document.getElementById('bookDatetime')?.value || '').trim();
      const notes    = (document.getElementById('bookNotes')?.value || '').trim();

      // Build WhatsApp message
      const lines = [
        '📋 *New Booking — The Hair Engineer*',
        '─────────────────────────',
        `👤 *Name:* ${name}`,
        `📍 *Location:* ${location}`,
        `✂️ *Service:* ${service}`,
        `📅 *Preferred Date & Time:* ${datetime}`,
      ];
      if (notes) lines.push(`📝 *Notes:* ${notes}`);
      lines.push('─────────────────────────');
      lines.push('Please confirm my booking. Thank you! 🙏');

      const message = lines.join('\n');
      const whatsappNumber = '2348000000000'; // ← replace with actual number
      const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

      // Show flash
      if (flashMessage) {
        flashMessage.style.display = 'block';
        setTimeout(function () {
          flashMessage.style.display = 'none';
        }, 3000);
      }

      // Open WhatsApp in new tab
      setTimeout(function () {
        window.open(url, '_blank', 'noopener,noreferrer');
      }, 400);

      bookingForm.reset();
    });
  }

  /* ==================== GALLERY LIGHTBOX (gallery.html) ==================== */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const galleryItems = document.querySelectorAll('.gallery-full-item[data-src]');

  if (lightbox && lightboxImg) {
    galleryItems.forEach(item => {
      item.addEventListener('click', function () {
        const src = item.getAttribute('data-src');
        const alt = item.getAttribute('data-alt') || 'The Hair Engineer';
        lightboxImg.src = src;
        lightboxImg.alt = alt;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
      lightboxImg.src = '';
    }

    lightboxClose?.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
    });
  }

  /* ==================== SMOOTH SCROLL (internal anchors) ==================== */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      const id = this.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        const offset = navbar ? navbar.offsetHeight + 16 : 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

})();