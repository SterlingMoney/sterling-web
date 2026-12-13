// Uses Astro's Vite setup so tests resolve the same path aliases and .astro files as the site.
import { getViteConfig } from 'astro/config';
import type { ViteUserConfig } from 'vitest/config';

const testConfig: ViteUserConfig = {
  test: { include: ['tests/**/*.test.ts'] },
};

export default getViteConfig(testConfig as Parameters<typeof getViteConfig>[0]);
