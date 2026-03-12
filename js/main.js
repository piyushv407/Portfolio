/* =============================================
   PIYUSH VAGHELA — PORTFOLIO JAVASCRIPT
   File: js/main.js
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── 1. SCROLL REVEAL ─── */
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach(el => revealObserver.observe(el));


  /* ─── 2. SKILL BAR ANIMATION ─── */
  const skillCards = document.querySelectorAll('.skill-card');
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
          bar.style.width = bar.dataset.width + '%';
        });
      }
    });
  }, { threshold: 0.3 });

  skillCards.forEach(card => barObserver.observe(card));


  /* ─── 3. ACTIVE NAV HIGHLIGHT ─── */
  const sections    = document.querySelectorAll('section[id]');
  const navLinks    = document.querySelectorAll('.nav-links a');
  const drawerLinks = document.querySelectorAll('.nav-drawer a');

  function updateActiveNav() {
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.id;
      }
    });

    [...navLinks, ...drawerLinks].forEach(link => {
      link.style.color = link.getAttribute('href') === '#' + current
        ? 'var(--cyan)'
        : '';
    });
  }

  window.addEventListener('scroll', updateActiveNav);


  /* ─── 4. HAMBURGER MENU ─── */
  const hamburger = document.getElementById('hamburger');
  const navDrawer = document.getElementById('nav-drawer');

  if (hamburger && navDrawer) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navDrawer.classList.toggle('open');
    });

    // Close drawer when a link is clicked
    navDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navDrawer.classList.remove('open');
      });
    });
  }


  /* ─── 5. CONTACT FORM ─── */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (formSuccess) {
        formSuccess.style.display = 'block';
      }
      contactForm.reset();
    });
  }


  /* ─── 6. SMOOTH CLOSE NAV ON RESIZE ─── */
  window.addEventListener('resize', () => {
    if (window.innerWidth > 700 && navDrawer) {
      navDrawer.classList.remove('open');
      if (hamburger) hamburger.classList.remove('open');
    }
  });

});
