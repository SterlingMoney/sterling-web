/**
 * Light / dark toggle. The site follows the system setting until the visitor picks a theme;
 * their pick is remembered. Picking the theme the system already uses clears the override,
 * so the site goes back to following the system.
 * The first paint is handled by the inline script in BaseLayout; keep the two in step.
 */
type Theme = 'light' | 'dark';

const STORAGE_KEY = 'sterling-theme';
/** The --bg token's light and dark values, for the browser's UI colour. */
const BROWSER_COLOUR: Record<Theme, string> = { light: '#F9F9F8', dark: '#0A0908' };

function readStored(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function writeStored(theme: Theme | null): void {
  try {
    if (theme) localStorage.setItem(STORAGE_KEY, theme);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Private mode or storage disabled: the choice lasts for this page only.
  }
}

export function initThemeToggle(): void {
  const root = document.documentElement;
  const systemLight = window.matchMedia('(prefers-color-scheme: light)');
  const systemTheme = (): Theme => (systemLight.matches ? 'light' : 'dark');
  const toggles = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]'));
  const meta = document.querySelector<HTMLMetaElement>('meta[data-theme-color]');

  const apply = (theme: Theme) => {
    root.dataset.theme = theme;
    meta?.setAttribute('content', BROWSER_COLOUR[theme]);
    toggles.forEach((button) => button.setAttribute('aria-pressed', String(theme === 'dark')));
  };

  apply(readStored() ?? systemTheme());

  systemLight.addEventListener('change', () => {
    if (!readStored()) apply(systemTheme());
  });

  toggles.forEach((button) =>
    button.addEventListener('click', () => {
      const next: Theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      writeStored(next === systemTheme() ? null : next);
      apply(next);
    }),
  );
}
