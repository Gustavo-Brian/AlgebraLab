// Keep the static site usable without npm or a CDN. Copy only shipped assets.
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const dist = 'node_modules/katex/dist';
mkdirSync('vendor/fonts', { recursive: true });
for (const file of ['katex.min.js', 'contrib/auto-render.min.js']) {
  copyFileSync(`${dist}/${file}`, `vendor/${file.split('/').at(-1)}`);
}
const css = readFileSync(`${dist}/katex.min.css`, 'utf8');
writeFileSync('vendor/katex.min.css', css.replace(/,url\(fonts\/[^)]+\.(?:woff|ttf)\) format\("[^"]+"\)/g, ''));
copyFileSync('node_modules/katex/LICENSE', 'vendor/KATEX-LICENSE.txt');
for (const file of readdirSync(`${dist}/fonts`).filter(name => name.endsWith('.woff2'))) {
  copyFileSync(`${dist}/fonts/${file}`, `vendor/fonts/${file}`);
}
for (const name of ['inter', 'space-grotesk']) {
  const dir = `node_modules/@fontsource-variable/${name}`;
  copyFileSync(`${dir}/files/${name}-latin-wght-normal.woff2`, `vendor/fonts/${name}.woff2`);
  const notice = readFileSync(`${dir}/LICENSE`, 'utf8').replace(/[ \t]+$/gm, '');
  writeFileSync(`vendor/${name}-LICENSE.txt`, notice);
}
