import { mkdirSync, copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = resolve(root, 'src');
const distDir = resolve(root, 'dist');

mkdirSync(distDir, { recursive: true });

for (const file of ['layers.css', 'tokens.css', 'themes.css']) {
  copyFileSync(resolve(srcDir, file), resolve(distDir, file));
}

// Emit single zero-import bundled default.css so consumers never hit relative @import path issues
const bundled = [
  '/* @mimas-ui/tokens — Mimas UI v1.0 Design Tokens (Zero-Override CSS @layer) */',
  readFileSync(resolve(srcDir, 'layers.css'), 'utf8'),
  readFileSync(resolve(srcDir, 'tokens.css'), 'utf8'),
  readFileSync(resolve(srcDir, 'themes.css'), 'utf8'),
].join('\n\n');

writeFileSync(resolve(distDir, 'default.css'), bundled, 'utf8');
console.log('Built @mimas-ui/tokens -> dist/{layers,tokens,themes,default}.css');
