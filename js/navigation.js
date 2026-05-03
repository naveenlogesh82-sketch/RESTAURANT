/* ==========================================
   NAVIGATION CONTROLLER
   ========================================== */

function initNavigation(lenis) {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const backToTop = document.getElementById('back-to-top');

  // ---- Scroll-based navbar style ----
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top visibility
    if (window.scrollY > 600) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  // ---- Smooth scroll nav links ----
  document.querySelectorAll('[data-nav]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target && lenis) {
        lenis.scrollTo(target, { offset: -60, duration: 1.5 });
      }
    });
  });

  // ---- Mobile menu ----
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';

      // Stagger animate links
      if (mobileMenu.classList.contains('active')) {
        gsap.fromTo(mobileMenu.querySelectorAll('a'),
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, stagger: 0.08, duration: 0.5, ease: 'power2.out', delay: 0.15 }
        );
      }
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('[data-mobile-nav]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';

        const target = document.querySelector(link.getAttribute('href'));
        if (target && lenis) {
          lenis.scrollTo(target, { offset: -60, duration: 1.5 });
        }
      });
    });
  }

  // ---- Hero CTA smooth scroll ----
  const heroCta = document.getElementById('hero-cta');
  if (heroCta) {
    heroCta.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector('#reservation');
      if (target && lenis) lenis.scrollTo(target, { offset: -60, duration: 1.5 });
    });
  }

  // ---- Book a Table CTA ----
  document.querySelectorAll('.nav-cta').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector('#reservation');
      if (target && lenis) lenis.scrollTo(target, { offset: -60, duration: 1.5 });
    });
  });

  // ---- Back to top ----
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      if (lenis) lenis.scrollTo(0, { duration: 2 });
    });
  }

  // ---- Active section detection ----
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('[data-nav]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(section => observer.observe(section));
}
