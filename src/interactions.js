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

function setupProjectDepth() {
  const visuals = document.querySelectorAll('.project__visual');
  if (window.matchMedia('(pointer: coarse)').matches) return;

  visuals.forEach((visual) => {
    visual.addEventListener('pointermove', (event) => {
      const rect = visual.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      visual.style.setProperty('--tilt-x', `${y * -2.5}deg`);
      visual.style.setProperty('--tilt-y', `${x * 3.5}deg`);
    });
    visual.addEventListener('pointerleave', () => {
      visual.style.setProperty('--tilt-x', '0deg');
      visual.style.setProperty('--tilt-y', '0deg');
    });
  });
}

export function setupInteractions() {
  setupHeader();
  setupReveals();
  setupProjectDepth();
}
