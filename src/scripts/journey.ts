/**
 * Scroll behaviour for the story:
 *  1. Opening line shrinks and fades as the phone rises into view (GSAP, tied to scroll).
 *  2. The beat in the middle of the screen is marked active, and the phone shows its screen.
 * With reduced motion, step 1 is skipped and the page simply scrolls.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initJourney(): void {
  const root = document.documentElement;
  root.setAttribute('data-js', '');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) root.setAttribute('data-reduced-motion', '');

  if (!reduceMotion) animateOpening();
  trackBeats();
}

function animateOpening(): void {
  const opening = document.querySelector<HTMLElement>('[data-opening]');
  const title = document.querySelector<HTMLElement>('[data-opening-title]');
  const phone = document.querySelector<HTMLElement>('[data-journey-phone]');
  if (!opening || !title || !phone) return;

  gsap.registerPlugin(ScrollTrigger);
  const desktop = window.matchMedia('(min-width: 1024px)');
  if (!desktop.matches) return;

  gsap
    .timeline({ scrollTrigger: { trigger: opening, start: 'top top', end: 'bottom top', scrub: 0.4 } })
    .to(title, { scale: 0.6, opacity: 0, y: -40, ease: 'none' }, 0)
    .fromTo(phone, { scale: 0.88 }, { scale: 1, ease: 'none' }, 0);
}

function trackBeats(): void {
  const beats = Array.from(document.querySelectorAll<HTMLElement>('[data-beat]'));
  const img = document.querySelector<HTMLImageElement>('[data-phone-img]');
  if (!beats.length || !('IntersectionObserver' in window)) return;

  const show = (beat: HTMLElement) => {
    beats.forEach((b) => b.toggleAttribute('data-active', b === beat));
    if (!img) return;
    const src = beat.dataset.screenSrc ?? '';
    img.hidden = !src;
    if (src && img.getAttribute('src') !== src) {
      img.src = src;
      img.alt = beat.dataset.screenAlt ?? '';
    }
  };

  const observer = new IntersectionObserver(
    (entries) => entries.filter((e) => e.isIntersecting).forEach((e) => show(e.target as HTMLElement)),
    { rootMargin: '-45% 0px -45% 0px' },
  );
  beats.forEach((b) => observer.observe(b));
  show(beats[0]);
}
