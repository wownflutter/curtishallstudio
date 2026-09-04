import { copyFile, mkdir } from 'node:fs/promises';

const routes = [
  'about',
  'exhibitions',
  'large-artwork',
  'psychological-portraits',
  'smaller-works',
];

await copyFile('dist-pages/index.html', 'dist-pages/404.html');

for (const route of routes) {
  await mkdir(`dist-pages/${route}`, { recursive: true });
  await copyFile('dist-pages/index.html', `dist-pages/${route}/index.html`);
}
