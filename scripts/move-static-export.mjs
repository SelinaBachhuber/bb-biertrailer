import fs from 'node:fs';
import path from 'node:path';

const exportDirectory = path.join(process.cwd(), 'out');
const publishDirectory = process.cwd();
const docsDirectory = path.join(publishDirectory, 'docs');
const generatedPaths = [
  '404.html',
  '404',
  '_next',
  '_not-found',
  'about',
  'contact',
  'gallery',
  'impressum',
  'products',
  'services',
  'index.html',
  'index.txt',
  '__next._full.txt',
  '__next._index.txt',
  '__next._tree.txt',
  '__next.__PAGE__.txt',
];

if (!fs.existsSync(exportDirectory) || !fs.statSync(exportDirectory).isDirectory()) {
  throw new Error('Next.js static export directory "out" was not created.');
}

fs.writeFileSync(path.join(exportDirectory, '.nojekyll'), '');
fs.rmSync(docsDirectory, { recursive: true, force: true });

for (const generatedPath of generatedPaths) {
  fs.rmSync(path.join(publishDirectory, generatedPath), { recursive: true, force: true });
}

fs.cpSync(exportDirectory, publishDirectory, { recursive: true, force: true });
