/**
 * Silver star: shines when clicked, then goes home.
 * On the home page it scrolls to the top instead of reloading.
 */
const SHINE_MS = 600;

export function initStarLink(): void {
  const link = document.querySelector<HTMLAnchorElement>('[data-star-link]');
  if (!link) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    const onHome = window.location.pathname === '/';

    link.classList.remove('is-shining');
    void link.offsetWidth; // restart the animation on repeat clicks
    if (!reduceMotion.matches) link.classList.add('is-shining');

    if (onHome) {
      event.preventDefault();
      history.replaceState(null, '', '/');
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    } else if (!reduceMotion.matches) {
      event.preventDefault();
      window.setTimeout(() => window.location.assign('/'), SHINE_MS);
    }
  });

  link.addEventListener('animationend', () => link.classList.remove('is-shining'));
}
