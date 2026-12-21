const bibtexButton = document.getElementById('bibtex-button');
const bibtexCitation = document.getElementById('paper-bibtex');
const bibtexStatus = document.getElementById('bibtex-status');

bibtexButton.addEventListener('click', async () => {
  bibtexCitation.hidden = false;
  bibtexButton.setAttribute('aria-expanded', 'true');
  bibtexStatus.textContent = '';
  try {
    await navigator.clipboard.writeText(bibtexCitation.textContent.trim());
    bibtexStatus.textContent = 'Copied!';
  } catch {
    bibtexStatus.textContent = 'Copy failed';
  }
});

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!reducedMotion.matches) {
  const sections = [...document.querySelectorAll('main > section')];
  const played = new Set();
  const animations = new Map();
  let bounds = [];
  let observer;
  let resizeObserver;

  const measure = () => {
    bounds = sections.map((section) => {
      const rect = section.getBoundingClientRect();
      return { section, top: rect.top + window.scrollY, bottom: rect.bottom + window.scrollY };
    });
  };
  measure();
  for (const item of bounds) {
    if (item.top < window.scrollY + window.innerHeight) played.add(item.section);
  }

  const reveal = (section) => {
    if (played.has(section) || reducedMotion.matches) return;
    played.add(section);
    observer?.unobserve(section);
    if (typeof section.animate !== 'function') return;
    const animation = section.animate(
      [{ opacity: .68 }, { opacity: 1 }],
      { duration: 520, easing: 'cubic-bezier(.22, 1, .36, 1)' }
    );
    animations.set(section, animation);
    animation.onfinish = () => animations.delete(section);
  };
  const revealAt = (top) => {
    const bottom = top + window.innerHeight + 32;
    for (const item of bounds) {
      if (item.bottom >= top && item.top <= bottom) reveal(item.section);
    }
  };
  const onWheel = (event) => {
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
    revealAt(Math.max(0, window.scrollY + event.deltaY * unit));
  };
  const onScroll = () => revealAt(window.scrollY);
  const onResize = () => { measure(); onScroll(); };

  window.addEventListener('wheel', onWheel, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  if (typeof window.IntersectionObserver === 'function') {
    observer = new window.IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) reveal(entry.target);
    }, { threshold: 0, rootMargin: '0px 0px 32px 0px' });
    for (const section of sections) if (!played.has(section)) observer.observe(section);
  }
  if (typeof window.ResizeObserver === 'function') {
    resizeObserver = new window.ResizeObserver(measure);
    resizeObserver.observe(document.querySelector('main'));
  }
  document.addEventListener('focusin', (event) => {
    const section = event.target?.closest?.('main > section');
    if (section) {
      played.add(section);
      observer?.unobserve(section);
      animations.get(section)?.cancel();
      animations.delete(section);
    }
  });
  reducedMotion.addEventListener('change', (event) => {
    if (!event.matches) return;
    for (const animation of animations.values()) animation.cancel();
    animations.clear();
    observer?.disconnect();
    resizeObserver?.disconnect();
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
  });
}
