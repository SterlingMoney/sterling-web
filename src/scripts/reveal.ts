/**
 * Entrance motion from the brand guide: blocks rise 16 px and fade in once as they enter the viewport.
 * Without JavaScript nothing is hidden; with reduced motion the CSS swaps the rise for a short fade.
 */
export function initReveal(): void {
  const root = document.documentElement;
  root.setAttribute('data-js', '');
  const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  items.forEach((el) => observer.observe(el));
}
