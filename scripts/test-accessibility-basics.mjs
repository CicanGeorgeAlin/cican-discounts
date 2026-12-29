import fs from 'node:fs';
import assert from 'node:assert/strict';

const html=fs.readFileSync('index.html','utf8');
const css=fs.readFileSync('styles.css','utf8');
const checks=[
 ['document language',/<html[^>]*\blang="en"/i.test(html)],
 ['responsive viewport',/<meta\s+name="viewport"[^>]*width=device-width/i.test(html)],
 ['skip link to main content',/<a[^>]*class="skip-link"[^>]*href="#main-content"/i.test(html)],
 ['main landmark with matching id',/<main\b[^>]*id="main-content"/i.test(html)],
 ['search form has accessible name',/<form[^>]*role="search"/i.test(html)&&/<label[^>]*for="search-input"/i.test(html)],
 ['search input has explicit type',/<input[^>]*id="search-input"[^>]*type="search"/i.test(html)],
 ['country selector has label',/<label[^>]*for="market-select"/i.test(html)&&/<select[^>]*id="market-select"/i.test(html)],
 ['offer updates announce changes',/id="offer-grid"[^>]*aria-live="polite"/i.test(html)],
 ['navigation has accessible label',/<nav[^>]*aria-label="Main navigation"/i.test(html)],
 ['privacy and terms are linked',/href="privacy\.html"/i.test(html)&&/href="terms\.html"/i.test(html)],
 ['keyboard focus indicator exists',/:where\(a,button,input,select,textarea,summary,\[tabindex\]\):focus-visible\s*\{/i.test(css)],
 ['skip link becomes visible on focus',/\.skip-link:focus\s*\{[^}]*transform:translateY\(0\)/i.test(css)],
 ['mobile navigation targets are at least 44px',/\.menu\[open\]\s+nav\s+a\s*\{[^}]*min-height:44px/i.test(css)],
 ['reduced-motion preference respected',/@media\s*\(prefers-reduced-motion:\s*reduce\)/i.test(css)]
];
for(const [name,ok] of checks){console.log((ok?'PASS ':'FAIL ')+name);assert.ok(ok,name);}
console.log('Accessibility baseline passed: '+checks.length+' checks. Manual screen-reader, contrast and device testing still required.');
