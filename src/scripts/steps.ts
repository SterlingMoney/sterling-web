/**
 * "How it works": as each step's text reaches the reading line, mark it active and
 * show its screen in the single phone. Inactive screens are hidden from screen readers.
 */
export function initSteps(): void {
  const steps = Array.from(document.querySelectorAll<HTMLElement>('[data-step]'));
  const screens = Array.from(document.querySelectorAll<HTMLElement>('[data-screen]'));
  if (!steps.length || !screens.length || !('IntersectionObserver' in window)) return;

  const activate = (id: string) => {
    steps.forEach((s) => s.toggleAttribute('data-active', s.dataset.step === id));
    screens.forEach((s) => {
      const on = s.dataset.screen === id;
      s.toggleAttribute('data-active', on);
      s.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
  };
  activate(steps[0].dataset.step ?? '');

  const observer = new IntersectionObserver(
    (entries) => entries.filter((e) => e.isIntersecting).forEach((e) => activate((e.target as HTMLElement).dataset.step ?? '')),
    { rootMargin: '-55% 0px -44% 0px' },
  );
  steps.forEach((s) => observer.observe(s));
}
