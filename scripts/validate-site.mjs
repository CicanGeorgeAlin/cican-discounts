import { readFileSync, existsSync } from 'node:fs';

const required = [
  'index.html', 'styles.css', 'app.js', 'offers.js', 'about.html',
  'disclosure.html', 'privacy.html', 'terms.html', 'verification.html',
  'savings-guide.html', 'favicon.svg', 'sitemap.xml', 'robots.txt', '404.html'
];

const missing = required.filter(file => !existsSync(file));
if (missing.length) {
  console.error('Missing required site files:', missing.join(', '));
  process.exit(1);
}

const html = readFileSync('index.html', 'utf8');
const app = readFileSync('app.js', 'utf8');
const offersSource = readFileSync('offers.js', 'utf8');

const requiredIds = ['search-form', 'search-input', 'offer-grid', 'empty-note', 'offer-count', 'year'];
const absentIds = requiredIds.filter(id => !html.includes('id="' + id + '"'));
if (absentIds.length) {
  console.error('Homepage is missing required elements:', absentIds.join(', '));
  process.exit(1);
}

if (!app.includes("window.CICAN_OFFERS") && !app.includes("CICAN_OFFERS")) {
  console.error('App does not reference the offer data source.');
  process.exit(1);
}
if (!offersSource.includes('window.CICAN_OFFERS')) {
  console.error('offers.js does not define the CICAN offer data source.');
  process.exit(1);
}

const offerMatch = offersSource.match(/window\.CICAN_OFFERS\s*=\s*(\[[\s\S]*?\]);/);
if (!offerMatch) {
  console.error('Could not read the offer array. Keep offers.js as a literal array assignment.');
  process.exit(1);
}
const offers = JSON.parse(offerMatch[1]);
if (!Array.isArray(offers)) {
  console.error('Offer data must be an array.');
  process.exit(1);
}

const errors = [];
const ids = new Set();
for (const [index, offer] of offers.entries()) {
  if (!offer || typeof offer !== 'object' || Array.isArray(offer)) {
    errors.push('Offer ' + (index + 1) + ' must be an object.');
    continue;
  }
  for (const field of ['merchant', 'category', 'title', 'description', 'region', 'url', 'status']) {
    if (!String(offer[field] ?? '').trim()) errors.push('Offer ' + (index + 1) + ' is missing ' + field + '.');
  }
  if (offer.status === 'verified' && !/^https:\/\//i.test(offer.url ?? '')) {
    errors.push('Verified offer ' + (index + 1) + ' must have an HTTPS destination.');
  }
  if (offer.id && ids.has(offer.id)) errors.push('Duplicate offer ID: ' + offer.id);
  if (offer.id) ids.add(offer.id);
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log('CICAN Discounts validation passed: ' + required.length + ' required files, homepage elements and ' + offers.length + ' offer records checked.');
