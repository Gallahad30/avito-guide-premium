const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const precisePointer = matchMedia('(hover: hover) and (pointer: fine)');
const hero = document.querySelector('.hero');
const heroArt = document.querySelector('.hero-art');

function moveArtwork(event) {
  if (reducedMotion.matches || !precisePointer.matches) return;
  const bounds = hero.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  heroArt.style.setProperty('--shift-x', `${x * -10}px`);
  heroArt.style.setProperty('--shift-y', `${y * -10}px`);
}

function resetArtwork() {
  heroArt.style.removeProperty('--shift-x');
  heroArt.style.removeProperty('--shift-y');
}

hero.addEventListener('pointermove', moveArtwork);
hero.addEventListener('pointerleave', resetArtwork);
reducedMotion.addEventListener('change', resetArtwork);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (!reducedMotion.matches) entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.35 });

  document.querySelectorAll('.chart, .book').forEach((element) => observer.observe(element));
}
