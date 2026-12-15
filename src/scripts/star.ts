/**
 * Silver star links (the nav logo and the dot on the footer wordmark's "i"):
 * shine when clicked, then go home. On the home page they scroll to the top instead of reloading.
 */
const SHINE_MS = 600;

export function initStarLink(): void {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll<HTMLAnchorElement>('[data-star-link]').forEach((link) => bindStarLink(link, reduceMotion));
}

function bindStarLink(link: HTMLAnchorElement, reduceMotion: MediaQueryList): void {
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
