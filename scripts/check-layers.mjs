/**
 * Enforces the dependency rules between layers. Runs in `npm run check`.
 *
 *   domain      -> domain only (pure rules, no frameworks)
 *   content     -> domain
 *   data        -> domain, lib (the only layer that may talk to Supabase)
 *   features    -> domain, config, lib, components/ui (never data)
 *   components  -> components, config, content, domain, features (public index only)
 *   pages       -> anything; only pages/api may wire in the data layer
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const root = new URL('../src', import.meta.url).pathname;
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(ts|astro|mjs)$/.test(name)) files.push(p);
  }
})(root);

const layerOf = (rel) => rel.split(sep)[0];
const aliasLayer = { '@domain': 'domain', '@content': 'content', '@data': 'data', '@features': 'features', '@components': 'components', '@config': 'config', '@lib': 'lib', '@layouts': 'layouts', '@styles': 'styles' };

const allowed = {
  domain: ['domain'],
  content: ['domain', 'content'],
  data: ['domain', 'lib', 'data'],
  features: ['domain', 'config', 'lib', 'components', 'features'],
  components: ['components', 'config', 'content', 'domain', 'features', 'styles'],
  layouts: ['components', 'config', 'styles', 'layouts'],
  lib: ['lib'],
  config: ['config'],
  scripts: ['scripts', 'config'],
  styles: ['styles'],
};

const errors = [];
for (const file of files) {
  const rel = relative(root, file);
  const from = layerOf(rel);
  const src = readFileSync(file, 'utf8');
  for (const m of src.matchAll(/(?:import|export)[^'"]*?from\s*['"]([^'"]+)['"]|import\s*['"]([^'"]+)['"]/g)) {
    const spec = m[1] ?? m[2];
    if (spec.includes('@supabase/') && from !== 'data') errors.push(`${rel}: only src/data may import ${spec}`);
    const alias = Object.keys(aliasLayer).find((a) => spec === a || spec.startsWith(a + '/'));
    if (!alias) continue;
    const to = aliasLayer[alias];
    if (from === 'pages') {
      if (to === 'data' && !rel.startsWith(`pages${sep}api${sep}`)) errors.push(`${rel}: only pages/api may use the data layer`);
      continue;
    }
    if (from === 'features' && to === 'components' && !spec.startsWith('@components/ui')) errors.push(`${rel}: features may only use components/ui`);
    if (to === 'features' && from !== 'features' && spec.split('/').length > 2) errors.push(`${rel}: import features through their index ('${spec.split('/').slice(0, 2).join('/')}')`);
    if (!(allowed[from] ?? []).includes(to)) errors.push(`${rel}: ${from} must not import ${to} ('${spec}')`);
  }
}

if (errors.length) {
  console.error(`Layer rules broken:\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log(`Layer rules OK (${files.length} files checked).`);
