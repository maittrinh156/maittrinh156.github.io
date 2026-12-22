// Remember Home's position independently of the long project page.
if (document.getElementById('about')) {
  const homeScrollKey = 'ha-mai-trinh-huynh:home-scroll';
  const saveHomePosition = () => {
    try {
      window.sessionStorage.setItem(homeScrollKey, JSON.stringify({
        x: window.scrollX,
        y: window.scrollY,
        sections: Object.fromEntries([...document.querySelectorAll('.home-scroll')].map((section) => [
          section.id, { x: section.scrollLeft, y: section.scrollTop },
        ])),
      }));
    } catch {
      // Navigation still works when browser storage is unavailable.
    }
  };
  window.addEventListener('pagehide', saveHomePosition);
  document.addEventListener('click', (event) => {
    if (event.target.closest?.('a[href="work.html"], a[href="blog.html"]')) saveHomePosition();
  });
  window.addEventListener('pageshow', () => {
    const homeUrl = new URL(window.location.href);
    if (homeUrl.searchParams.get('restore') !== 'home') return;
    homeUrl.searchParams.delete('restore');
    window.history.replaceState(window.history.state, '', homeUrl.href);
    try {
      const position = JSON.parse(window.sessionStorage.getItem(homeScrollKey));
      if (!position || !Number.isFinite(position.x) || !Number.isFinite(position.y)) return;
      window.requestAnimationFrame(() => {
        for (const section of document.querySelectorAll('.home-scroll')) {
          const saved = position.sections?.[section.id];
          if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
            section.scrollLeft = Math.max(0, saved.x);
            section.scrollTop = Math.max(0, saved.y);
          }
        }
        window.scrollTo({ left: Math.max(0, position.x), top: Math.max(0, position.y), behavior: 'auto' });
      });
    } catch {
      // A direct visit or unavailable storage falls back to the top of Home.
    }
  });
}

// Keep project contents visible and track the section nearest the top of the viewport.
const workContents = document.querySelector('.work-contents nav');
if (workContents) {
  const entries = [...workContents.querySelectorAll('a[href^="#"]')].map((link) => ({
    link,
    section: document.getElementById(link.hash.slice(1)),
  })).filter((entry) => entry.section);
  let scheduled = false;
  const updateContents = () => {
    scheduled = false;
    const threshold = Math.max(140, Math.min(180, window.innerHeight * .25));
    let current = entries[0];
    for (const entry of entries) {
      if (entry.section.getBoundingClientRect().top <= threshold) current = entry;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
      current = entries[entries.length - 1];
    }
    if (!current) return;
    for (const entry of entries) {
      if (entry === current) entry.link.setAttribute('aria-current', 'location');
      else entry.link.removeAttribute('aria-current');
    }
    // Scroll only the contents menu, never the article, to expose its active item.
    const item = current.link.getBoundingClientRect();
    const menu = workContents.getBoundingClientRect();
    if (item.left < menu.left) workContents.scrollLeft += item.left - menu.left;
    else if (item.right > menu.right) workContents.scrollLeft += item.right - menu.right;
    if (item.top < menu.top) workContents.scrollTop += item.top - menu.top;
    else if (item.bottom > menu.bottom) workContents.scrollTop += item.bottom - menu.bottom;
  };
  const scheduleContents = () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updateContents);
  };
  window.addEventListener('scroll', scheduleContents, { passive: true });
  window.addEventListener('resize', scheduleContents, { passive: true });
  window.addEventListener('pageshow', scheduleContents);
  window.addEventListener('hashchange', scheduleContents);
  if (typeof window.ResizeObserver === 'function') {
    new window.ResizeObserver(scheduleContents).observe(document.querySelector('main'));
  }
  scheduleContents();
}

const bibtexButton = document.getElementById('bibtex-button');
const bibtexCitation = document.getElementById('paper-bibtex');
const bibtexStatus = document.getElementById('bibtex-status');

if (bibtexButton && bibtexCitation && bibtexStatus) {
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
}
