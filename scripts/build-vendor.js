import { mkdir, copyFile } from 'node:fs/promises';
import { build } from 'esbuild';

const files = {
  'lenis.js': 'node_modules/lenis/dist/lenis.mjs',
  'gsap.js': 'node_modules/gsap/index.js',
  'gsap-core.js': 'node_modules/gsap/gsap-core.js',
  'CSSPlugin.js': 'node_modules/gsap/CSSPlugin.js',
  'Observer.js': 'node_modules/gsap/Observer.js',
  'ScrollTrigger.js': 'node_modules/gsap/ScrollTrigger.js'
};
await mkdir('vendor', { recursive: true });
await Promise.all(Object.entries(files).map(([name, source]) => copyFile(source, 'vendor/' + name)));
await build({
  entryPoints: ['src/hero-components.tsx'],
  bundle: true,
  format: 'esm',
  jsx: 'automatic',
  minify: true,
  outfile: 'vendor/hero-components.js',
  define: { 'process.env.NODE_ENV': '"production"' }
});
