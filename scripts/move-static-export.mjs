import fs from 'node:fs';
import path from 'node:path';

const exportDirectory = path.join(process.cwd(), 'out');
const docsDirectory = path.join(process.cwd(), 'docs');

if (!fs.existsSync(exportDirectory) || !fs.statSync(exportDirectory).isDirectory()) {
  throw new Error('Next.js static export directory "out" was not created.');
}

fs.rmSync(docsDirectory, { recursive: true, force: true });
fs.renameSync(exportDirectory, docsDirectory);
