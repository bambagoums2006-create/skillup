// ===========================
// SKILLUP — Main JS
// ===========================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Active nav link ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    if (link.getAttribute('href') === currentPage) link.classList.add('active');
  });

  // ---- Hamburger menu ----
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }

  // ---- Fade-in on scroll ----
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // ---- Counter animation ----
  function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current).toLocaleString('fr-FR');
    }, 16);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

  // ---- Contact form validation ----
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      form.querySelectorAll('[required]').forEach(field => {
        const err = field.nextElementSibling;
        if (!field.value.trim()) {
          field.classList.add('error');
          if (err && err.classList.contains('field-error')) err.style.display = 'block';
          valid = false;
        } else {
          field.classList.remove('error');
          if (err && err.classList.contains('field-error')) err.style.display = 'none';
        }
      });

      // Email validation
      const emailField = form.querySelector('[type="email"]');
      if (emailField && emailField.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailField.value)) {
          emailField.classList.add('error');
          const err = emailField.nextElementSibling;
          if (err && err.classList.contains('field-error')) {
            err.textContent = 'Adresse email invalide.';
            err.style.display = 'block';
          }
          valid = false;
        }
      }

      if (valid) {
        const btn = form.querySelector('[type="submit"]');
        btn.textContent = '✓ Message envoyé !';
        btn.style.background = '#06d6a0';
        btn.disabled = true;
        form.reset();
        setTimeout(() => {
          btn.textContent = 'Envoyer le message';
          btn.style.background = '';
          btn.disabled = false;
        }, 4000);
      }
    });

    // Real-time validation
    form.querySelectorAll('[required]').forEach(field => {
      field.addEventListener('input', () => {
        if (field.value.trim()) {
          field.classList.remove('error');
          const err = field.nextElementSibling;
          if (err && err.classList.contains('field-error')) err.style.display = 'none';
        }
      });
    });
  }

  // ---- Formation filter (formations page) ----
  const filterBtns = document.querySelectorAll('.filter-btn');
  const formationCards = document.querySelectorAll('.formation-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      formationCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'block';
          setTimeout(() => card.style.opacity = '1', 10);
        } else {
          card.style.opacity = '0';
          setTimeout(() => card.style.display = 'none', 250);
        }
      });
    });
  });

  // ---- Smooth reveal for hero ----
  document.querySelectorAll('.hero-animate').forEach((el, i) => {
    el.style.animationDelay = `${i * 0.12}s`;
    el.classList.add('hero-visible');
  });

});
