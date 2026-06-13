/* ════════════════════════════════════════════════════════════
   AHQ ASSOCIATES — MAIN SCRIPT
════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function () {

  /* ─────────────────────────────────────────────
     THEME TOGGLE (Light / Dark) with persistence
  ───────────────────────────────────────────── */
  const themeToggle = document.getElementById('theme-toggle');
  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
      root.removeAttribute('data-theme');
      themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
  }

  const savedTheme = localStorage.getItem('ahq-theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(savedTheme);

  themeToggle.addEventListener('click', function () {
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('ahq-theme', next);
  });

  /* ─────────────────────────────────────────────
     MOBILE NAV
  ───────────────────────────────────────────── */
  const menuToggle = document.querySelector('.menu-toggle');
  const navbar = document.querySelector('.navbar');

  if (menuToggle && navbar) {
    menuToggle.addEventListener('click', function () {
      navbar.classList.toggle('open');
      const icon = menuToggle.querySelector('i');
      icon.className = navbar.classList.contains('open') ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    });

    navbar.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navbar.classList.remove('open');
        menuToggle.querySelector('i').className = 'fa-solid fa-bars';
      });
    });
  }

  /* ─────────────────────────────────────────────
     HEADER SCROLL STATE + BACK TO TOP
  ───────────────────────────────────────────── */
  const header = document.querySelector('.header');
  const backToTop = document.querySelector('.back-to-top');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 30) header.classList.add('scrolled');
    else header.classList.remove('scrolled');

    if (window.scrollY > 400) backToTop.classList.add('show');
    else backToTop.classList.remove('show');
  });

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ─────────────────────────────────────────────
     ANIMATED COUNTERS
  ───────────────────────────────────────────── */
  const counters = document.querySelectorAll('.counter');
  let countersStarted = false;

  function startCounters() {
    if (countersStarted) return;
    countersStarted = true;
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const duration = 1500;
      const startTime = performance.now();
      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        counter.textContent = Math.floor(progress * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(tick);
        else counter.textContent = target.toLocaleString();
      }
      requestAnimationFrame(tick);
    });
  }

  const statsSection = document.querySelector('.hero-stats');
  if (statsSection) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) startCounters(); });
    }, { threshold: 0.3 });
    observer.observe(statsSection);
  }

  /* ─────────────────────────────────────────────
     SERVICE TABS
  ───────────────────────────────────────────── */
  const serviceTabs = document.querySelectorAll('.service-tab');
  const serviceGroups = document.querySelectorAll('.service-group');

  serviceTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      serviceTabs.forEach(t => t.classList.remove('active'));
      serviceGroups.forEach(g => g.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.group).classList.add('active');
    });
  });

  /* ─────────────────────────────────────────────
     SERVICE DETAIL MODAL
  ───────────────────────────────────────────── */
  const modalOverlay = document.getElementById('service-modal');
  const modalBox = modalOverlay ? modalOverlay.querySelector('.modal-box') : null;

  function buildList(items) {
    return '<ul>' + items.map(i => `<li>${i}</li>`).join('') + '</ul>';
  }

  function openServiceModal(key) {
    const data = SERVICES_DATA[key];
    if (!data || !modalBox) return;

    modalBox.innerHTML = `
      <div class="modal-header">
        <div style="display:flex;gap:1.8rem;align-items:flex-start;">
          <div class="s-icon"><i class="fa-solid ${data.icon}"></i></div>
          <div>
            <h2>${data.title}</h2>
            <p>${data.subtitle}</p>
          </div>
        </div>
        <button class="modal-close" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div class="modal-body">
        <p>${data.overview}</p>
        <h4>Key Features</h4>
        ${buildList(data.features)}
        <h4>Benefits</h4>
        ${buildList(data.benefits)}
        <h4>Our Process</h4>
        ${buildList(data.process)}
        <h4>Deliverables</h4>
        ${buildList(data.deliverables)}
        <div class="modal-cta">
          <a href="#contact" class="btn btn-primary close-modal-link"><i class="fa-solid fa-paper-plane"></i> Request a Quote</a>
          <a href="tel:+923212011183" class="btn btn-dark"><i class="fa-solid fa-phone"></i> Call Us</a>
        </div>
      </div>
    `;

    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';

    modalBox.querySelector('.modal-close').addEventListener('click', closeServiceModal);
    const closeLink = modalBox.querySelector('.close-modal-link');
    if (closeLink) closeLink.addEventListener('click', closeServiceModal);
  }

  function closeServiceModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-service]').forEach(card => {
    card.addEventListener('click', () => openServiceModal(card.dataset.service));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openServiceModal(card.dataset.service); }
    });
  });

  if (modalOverlay) {
    modalOverlay.addEventListener('click', e => {
      if (e.target === modalOverlay) closeServiceModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && modalOverlay.classList.contains('open')) closeServiceModal();
    });
  }

  /* ─────────────────────────────────────────────
     FAQ — CATEGORY FILTER + ACCORDION (FIXED)
  ───────────────────────────────────────────── */
  const faqList = document.getElementById('faq-list');
  const faqCats = document.querySelectorAll('.faq-cat');

  if (faqList) {
    function renderFAQs(category) {
      faqList.innerHTML = '';
      const filtered = category === 'all' ? FAQ_DATA : FAQ_DATA.filter(f => f.cat === category);

      filtered.forEach((item, idx) => {
        const el = document.createElement('div');
        el.className = 'faq-item show';
        el.innerHTML = `
          <button class="faq-question" aria-expanded="false">
            <span>${item.q}</span>
            <span class="icon"><i class="fa-solid fa-plus"></i></span>
          </button>
          <div class="faq-answer"><p>${item.a}</p></div>
        `;
        faqList.appendChild(el);

        const btn = el.querySelector('.faq-question');
        btn.addEventListener('click', () => {
          const isOpen = el.classList.contains('open');
          // Close all others
          faqList.querySelectorAll('.faq-item.open').forEach(open => {
            if (open !== el) {
              open.classList.remove('open');
              open.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            }
          });
          el.classList.toggle('open', !isOpen);
          btn.setAttribute('aria-expanded', String(!isOpen));
        });
      });
    }

    renderFAQs('all');

    faqCats.forEach(cat => {
      cat.addEventListener('click', () => {
        faqCats.forEach(c => c.classList.remove('active'));
        cat.classList.add('active');
        renderFAQs(cat.dataset.cat);
      });
    });
  }

  /* ─────────────────────────────────────────────
     CONTACT FORM — AJAX SUBMIT WITH FEEDBACK
  ───────────────────────────────────────────── */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const msgBox = document.getElementById('contact-form-msg');
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
      msgBox.className = 'form-msg';
      msgBox.textContent = '';

      try {
        const res = await fetch(contactForm.action, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { Accept: 'application/json' }
        });
        if (res.ok) {
          msgBox.className = 'form-msg success';
          msgBox.textContent = "Thank you! Your message has been sent — we'll get back to you within 1-2 business days.";
          contactForm.reset();
        } else {
          throw new Error('Submission failed');
        }
      } catch (err) {
        msgBox.className = 'form-msg error';
        msgBox.textContent = 'Something went wrong. Please try again or contact us directly by phone.';
      } finally {
        btn.disabled = false;
        btn.innerHTML = originalText;
      }
    });
  }

  /* ─────────────────────────────────────────────
     NEWSLETTER FORM FEEDBACK
  ───────────────────────────────────────────── */
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function () {
      const btn = newsletterForm.querySelector('button');
      btn.innerHTML = '<i class="fa-solid fa-check"></i>';
    });
  }

  /* ─────────────────────────────────────────────
     SCROLL-REVEAL ANIMATIONS
  ───────────────────────────────────────────── */
  const revealEls = document.querySelectorAll('.service-card, .division-card, .testimonial-card, .leader-card, .team-card, .contact-card');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
  });

});
