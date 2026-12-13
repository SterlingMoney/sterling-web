// @ts-check
import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';

// Pages are static by default (fast, cheap, good for SEO).
// Only routes that opt out with `export const prerender = false` run on Netlify Functions.
export default defineConfig({
  site: 'https://sterlingmoney.ca',
  output: 'static',
  adapter: netlify({
    // We have no edge functions and don't use Netlify image transforms.
    // Turning their local emulation off removes the Deno/edge-server error in `npm run dev`.
    devFeatures: { edgeFunctions: false, images: false, environmentVariables: false },
  }),
});
