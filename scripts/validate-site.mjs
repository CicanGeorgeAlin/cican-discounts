import { readFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import vm from 'node:vm';

const root = process.cwd();
const required = [
  'index.html', 'styles.css', 'app.js', 'offers.js', 'about.html',
  'disclosure.html', 'privacy.html', 'terms.html', 'verification.html',
  'savings-guide.html', 'favicon.svg', 'sitemap.xml', 'robots.txt', '404.html'
];
const errors = [];
for (const file of required) {
  if (!existsSync(join(root, file))) errors.push(`Missing required file: ${file}`);
}
const htmlFiles = required.filter(f => f.endsWith('.html') && existsSync(join(root, f)));
for (const file of htmlFiles) {
  const html = readFileSync(join(root, file), 'utf8');
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const value = match[1];
    if (/^(https?:|mailto:|tel:|#|data:|\/\/)/i.test(value)) continue;
    const local = value.split('#')[0].split('?')[0];
    if (local && !existsSync(resolve(root, file === 'index.html' ? local : local))) {
      // Site pages live in the repository root; relative links resolve from that root.
      if (!existsSync(join(root, local))) errors.push(`${file}: missing local target ${value}`);
    }
  }
}
const offersSource = readFileSync(join(root, 'offers.js'), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(offersSource, sandbox);
const offers = sandbox.window.CICAN_OFFERS;
if (!Array.isArray(offers)) errors.push('offers.js must define window.CICAN_OFFERS as an array');
else {
  const ids = new Set();
  for (const [i, offer] of offers.entries()) {
    if (!offer || typeof offer !== 'object') { errors.push(`Offer ${i + 1} is not an object`); continue; }
    for (const field of ['merchant', 'category', 'title', 'description', 'region', 'url', 'status']) {
      if (!String(offer[field] ?? '').trim()) errors.push(`Offer ${i + 1}: missing ${field}`);
    }
    if (offer.status === 'verified' && !/^https:\/\//i.test(offer.url ?? '')) errors.push(`Offer ${i + 1}: verified offer must use HTTPS URL`);
    if (offer.id) {
      if (ids.has(offer.id)) errors.push(`Duplicate offer id: ${offer.id}`);
      ids.add(offer.id);
    }
  }
}
if (errors.length) {
  console.error('CICAN site validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`CICAN site validation passed. Checked ${required.length} required files, ${htmlFiles.length} HTML pages and ${offers.length} offer records.`);
