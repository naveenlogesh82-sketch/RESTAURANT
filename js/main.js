/* ==========================================
   MAIN ORCHESTRATOR
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ---- 1. Preloader Animation ----
  const preloaderTL = gsap.timeline();

  preloaderTL
    .to('#preloader .loader-name span', {
      opacity: 1,
      y: 0,
      stagger: 0.08,
      duration: 0.6,
      ease: 'power3.out'
    })
    .to('#preloader .loader-line', {
      width: '120px',
      duration: 0.6,
      ease: 'power2.inOut'
    }, '-=0.2')
    .to('#preloader .loader-tagline', {
      opacity: 1,
      duration: 0.5,
      ease: 'power2.out'
    }, '-=0.2')
    .to('#preloader', {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.inOut',
      delay: 0.5
    })
    .set('#preloader', { display: 'none' });

  // ---- 2. Initialize Lenis Smooth Scroll ----
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    smoothWheel: true
  });

  // Sync Lenis with GSAP ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  // ---- 3. Initialize All Modules ----
  initParticles();
  initAnimations();
  initMenuTabs();
  initNavigation(lenis);

});
