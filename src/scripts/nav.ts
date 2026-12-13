/**
 * Nav behaviour: a hairline once the page scrolls, and the nav's waitlist button
 * steps aside while the waitlist form itself is on screen (one primary action at a time).
 */
import { anchors } from '../config/site';

export function initNavCta(): void {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  const cta = document.querySelector<HTMLElement>('[data-nav-cta]');
  const form = document.getElementById(anchors.waitlist);

  if (nav) {
    const onScroll = () => nav.toggleAttribute('data-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  if (cta && form && 'IntersectionObserver' in window) {
    new IntersectionObserver(
      ([entry]) => cta.toggleAttribute('data-hidden', entry.isIntersecting),
      { threshold: 0.4 },
    ).observe(form);
  }
}
