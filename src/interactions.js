function setupHeader() {
  const header = document.querySelector('[data-header]');
  let lastY = window.scrollY;

  window.addEventListener('scroll', () => {
    const currentY = window.scrollY;
    header.classList.toggle('site-header--scrolled', currentY > 24);
    header.classList.toggle('site-header--hidden', currentY > lastY && currentY > 180);
    lastY = currentY;
  }, { passive: true });
}

function setupReveals() {
  const revealItems = document.querySelectorAll('[data-reveal]');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  revealItems.forEach((item) => observer.observe(item));
}

export function setupInteractions() {
  setupHeader();
  setupReveals();
}
