// Builds the upload package for Hostinger (or any Apache / LiteSpeed host):
//   hostinger/                       the finished site, ready to upload as-is
//   marcom-growth-hostinger.zip      the same folder as one zip (upload it, then Extract in Hostinger)
// Run with: npm run build:hostinger   (it runs the normal build first)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const dist = path.resolve('dist');
const out = path.resolve('hostinger');
const zip = path.resolve('marcom-growth-hostinger.zip');
if (!fs.existsSync(path.join(dist, 'index.html'))) throw new Error('dist/ is missing: run npm run build first');

fs.rmSync(out, { recursive: true, force: true });
fs.rmSync(zip, { force: true });
// copy dist/ without the .br/.gz copies (Hostinger compresses on its own)
fs.cpSync(dist, out, { recursive: true, filter: (src) => !/\.(br|gz)$/.test(src) });
fs.copyFileSync(path.resolve('deploy/hostinger/.htaccess'), path.join(out, '.htaccess'));

// zip the folder's contents (so they land straight in the subdomain's folder when extracted)
try {
  if (process.platform === 'win32') {
    execFileSync(path.join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'tar.exe'), ['-a', '-c', '-f', zip, '-C', out, ...fs.readdirSync(out)], { stdio: 'inherit' });
  } else {
    execFileSync('zip', ['-r', '-q', '-X', zip, ...fs.readdirSync(out)], { cwd: out, stdio: 'inherit' });
  }
} catch (e) {
  console.warn('Could not create the zip automatically; zip the contents of hostinger/ by hand.', e.message);
}

let files = 0, bytes = 0;
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const f = path.join(d, e.name);
  if (e.isDirectory()) return walk(f);
  files++; bytes += fs.statSync(f).size;
});
walk(out);
console.log(`Hostinger package: hostinger/ (${files} files, ${(bytes / 1048576).toFixed(1)} MB)` + (fs.existsSync(zip) ? ` and ${path.basename(zip)} (${(fs.statSync(zip).size / 1048576).toFixed(1)} MB)` : ''));
