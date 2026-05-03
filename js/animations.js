/* ==========================================
   GSAP SCROLL ANIMATIONS
   ========================================== */

const menuData = {
  starters: [
    { name: 'Seared Scallops', price: '₹850', desc: 'Pan-seared diver scallops on cauliflower purée with crispy pancetta and herb oil.', img: 'assets/images/gallery-3.png' },
    { name: 'Truffle Arancini', price: '₹680', desc: 'Golden risotto balls with black truffle, mozzarella centre, and roasted garlic aioli.', img: 'assets/images/gallery-6.png' },
    { name: 'Tuna Tartare', price: '₹920', desc: 'Fresh yellowfin tuna with avocado mousse, sesame tuile, and citrus ponzu.', img: 'assets/images/gallery-2.png' }
  ],
  mains: [
    { name: 'Ribeye Steak', price: '₹2,400', desc: 'Prime 300g ribeye with roasted vegetables, red wine jus, and truffle mashed potato.', img: 'assets/images/gallery-1.png' },
    { name: 'Grilled Lobster', price: '₹2,800', desc: 'Whole butter-poached lobster tail with asparagus, lemon beurre blanc and herb risotto.', img: 'assets/images/gallery-3.png' },
    { name: 'Truffle Pasta', price: '₹1,600', desc: 'Handmade fettuccine with shaved black truffle, aged parmesan cream and fresh herbs.', img: 'assets/images/gallery-2.png' }
  ],
  desserts: [
    { name: 'Chocolate Sphere', price: '₹750', desc: 'Valrhona dark chocolate dome with gold leaf, raspberry coulis, and salted caramel.', img: 'assets/images/gallery-4.png' },
    { name: 'Crème Brûlée', price: '₹580', desc: 'Classic Madagascan vanilla bean custard with caramelised sugar crust.', img: 'assets/images/gallery-6.png' },
    { name: 'Tiramisu', price: '₹620', desc: 'Layers of mascarpone, espresso-soaked ladyfingers, and Amaretto cocoa.', img: 'assets/images/gallery-1.png' }
  ],
  beverages: [
    { name: 'Smoky Old Fashioned', price: '₹880', desc: 'Bourbon, smoked maple syrup, Angostura bitters, and flamed orange peel.', img: 'assets/images/gallery-5.png' },
    { name: 'Sommelier\'s Pick', price: '₹1,200', desc: 'A curated glass of premium reserve wine, selected by our head sommelier.', img: 'assets/images/gallery-4.png' },
    { name: 'Espresso Martini', price: '₹780', desc: 'Rich espresso, premium vodka, Kahlúa, and vanilla bean foam.', img: 'assets/images/gallery-3.png' }
  ]
};

function renderMenu(category) {
  const grid = document.getElementById('menu-grid');
  if (!grid) return;
  const items = menuData[category] || menuData.starters;
  grid.innerHTML = items.map(item => `
    <div class="menu-card reveal-up">
      <div class="menu-card-inner">
        <div class="menu-card-front">
          <img src="${item.img}" alt="${item.name}">
          <div class="card-info">
            <h4>${item.name}</h4>
            <span class="price">${item.price}</span>
          </div>
        </div>
        <div class="menu-card-back">
          <h4>${item.name}</h4>
          <p>${item.desc}</p>
          <button class="order-btn">View Details</button>
        </div>
      </div>
    </div>
  `).join('');
  gsap.fromTo('#menu-grid .menu-card',
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, stagger: 0.12, duration: 0.6, ease: 'power2.out' }
  );
}

function initMenuTabs() {
  const tabs = document.querySelectorAll('.menu-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderMenu(tab.dataset.category);
    });
  });
  renderMenu('starters');
}

function initAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // Hero text reveal
  gsap.to('.hero-content h1 .word span', { y: 0, stagger: 0.1, duration: 1, ease: 'power3.out', delay: 2.8 });
  gsap.to('.hero-tagline', { opacity: 1, duration: 1, ease: 'power2.out', delay: 3.4 });
  gsap.fromTo('.hero-cta', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 3.7 });
  gsap.to('.hero-feature', { opacity: 1, y: 0, stagger: 0.15, duration: 0.7, ease: 'power2.out', delay: 4 });

  // Hero parallax BG on scroll
  gsap.to('.hero-bg', {
    scale: 1.2, ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  // Parallax dividers
  document.querySelectorAll('.parallax-divider').forEach(divider => {
    gsap.to(divider.querySelector('.parallax-divider-bg'), {
      y: '30%', ease: 'none',
      scrollTrigger: { trigger: divider, start: 'top bottom', end: 'bottom top', scrub: true }
    });
  });

  // Generic scroll reveals
  const revealTypes = [
    { selector: '.reveal-up', from: { opacity: 0, y: 50 } },
    { selector: '.reveal-left', from: { opacity: 0, x: -50 } },
    { selector: '.reveal-right', from: { opacity: 0, x: 50 } },
    { selector: '.reveal-scale', from: { opacity: 0, scale: 0.85 } }
  ];
  revealTypes.forEach(({ selector, from }) => {
    gsap.utils.toArray(selector).forEach(el => {
      gsap.fromTo(el, from, {
        opacity: 1, x: 0, y: 0, scale: 1, duration: 0.9, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
      });
    });
  });

  // Number counters
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    gsap.fromTo(el, { innerText: 0 }, {
      innerText: target, duration: 2, ease: 'power1.out', snap: { innerText: 1 },
      scrollTrigger: { trigger: el, start: 'top 85%' },
      onUpdate() { el.textContent = Math.round(parseFloat(el.textContent)) + '+'; }
    });
  });

  // Gallery clip-path reveal
  gsap.utils.toArray('.gallery-item').forEach((item, i) => {
    gsap.fromTo(item, { clipPath: 'inset(100% 0 0 0)' }, {
      clipPath: 'inset(0% 0 0 0)', duration: 1, ease: 'power3.inOut',
      scrollTrigger: { trigger: item, start: 'top 85%', toggleActions: 'play none none none' },
      delay: i * 0.08
    });
  });

  // About 3D tilt
  const tiltEl = document.getElementById('about-tilt');
  if (tiltEl) {
    const wrap = tiltEl.closest('.about-image-wrap');
    wrap.addEventListener('mousemove', (e) => {
      const rect = wrap.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(tiltEl, { rotateY: x * 15, rotateX: -y * 10, duration: 0.4, ease: 'power2.out' });
    });
    wrap.addEventListener('mouseleave', () => {
      gsap.to(tiltEl, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'power2.out' });
    });
  }

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      lightboxImg.src = item.querySelector('img').src;
      lightbox.classList.add('active');
    });
  });
  document.getElementById('lightbox-close')?.addEventListener('click', () => lightbox.classList.remove('active'));
  lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('active'); });

  // Reservation form
  const form = document.getElementById('reservation-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = document.getElementById('form-submit');
      btn.textContent = '✓ Reservation Confirmed!';
      btn.style.background = '#2ecc71';
      setTimeout(() => { btn.textContent = 'Reserve Now'; btn.style.background = ''; form.reset(); }, 3000);
    });
  }
}
