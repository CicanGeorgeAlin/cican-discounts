import { publicationGate } from './offer-publication-gate.mjs';
import { readFileSync, existsSync } from 'node:fs';

const required = [
  'index.html','travel.html','travel-partners.html','travel-partners.js','partner-link-check.html','partner-link-check.js','scripts/test-partner-link-check.mjs','scripts/offer-publication-gate.mjs','scripts/test-offer-publication-gate.mjs','destinations.html','dublin.html','london.html','paris.html','amsterdam.html','rome.html','berlin.html','madrid.html','lisbon.html','vienna.html','partners.html','partners.js','partner-workspace.html','partner-workspace.js','styles.css','app.js','offers.js','analytics-config.js','analytics.js',
  'about.html','disclosure.html','privacy.html','terms.html','verification.html',
  'savings-guide.html','savings-calculator.html','newsletter.html','IRELAND-SHOPPING-GUIDE.html',
  'favicon.svg','sitemap.xml','robots.txt','404.html','MARKETING-PLAYBOOK.md','LEGAL-AND-TRUST-LAUNCH-CHECKLIST.md',
  'NEWSLETTER-INTEGRATION.md','OFFER-DATA-STANDARD.md','DESTINATION-PAGE-STANDARD.md','destination-page-template.html','scripts/audit-expiry.mjs','scripts/prepare-offer-import.mjs','scripts/test-partner-readiness.mjs','PARTNER-OUTREACH-PIPELINE.md','PARTNER-ONBOARDING-WORKFLOW.md','partner-onboarding-template.json','AFFILIATE-PARTNER-REGISTER.md','TRAVEL-PARTNER-PIPELINE.md','TRAVEL-AFFILIATE-PROSPECTS.md','SOCIAL-CONTENT-KIT.md','OFFER-REVIEW-CHECKLIST.md','offer-submission-template.json'
];
const missing=required.filter(file=>!existsSync(file));
if(missing.length){console.error('Missing required files:',missing.join(', '));process.exit(1);}
const read=file=>readFileSync(file,'utf8');
const html=read('index.html'), app=read('app.js'), source=read('offers.js');
const requiredIds=['search-form','search-input','offer-grid','empty-note','offer-count','year','market-select','market-note'];
const absent=requiredIds.filter(id=>!html.includes('id="'+id+'"'));
if(absent.length){console.error('Homepage missing required elements:',absent.join(', '));process.exit(1);}
const workspace=read('partner-workspace.js');
if(!workspace.includes('marketChecks')||!workspace.includes('market-checks')||!workspace.includes('evidenceUrl')){console.error('Partner workspace must validate country-by-country publisher, customer, availability and placement evidence.');process.exit(1);}
if(!workspace.includes('localStorage')||!read('partner-workspace.html').includes('Export backup')||!read('partner-workspace.html').includes('not a secure login')){console.error('Partner workspace must be local-only and disclose its security limits.');process.exit(1);}
const readiness=read('partner-workspace.js');
if(!read('scripts/test-partner-readiness.mjs').includes('Partner readiness tests passed')||!read('partner-workspace.html').includes('readiness-report')||!read('partner-workspace.html').includes('readiness-summary')||!readiness.includes('function readiness(r)')||!readiness.includes('offerReady,offers,offerMissing,publicationReady:false')||!readiness.includes('offerChecks')||!read('partner-workspace.html').includes('offer-checks')||!readiness.includes('validCountries')){console.error('Partner readiness report must separate programme evidence from customer-offer approval.');process.exit(1);}
const partnerJs=read('partners.js');
if(!partnerJs.includes("markets:['US']")||!partnerJs.includes('Programme relationship only')||!partnerJs.includes("market==='UNKNOWN'")||!partnerJs.includes('const pending=')){console.error('Partner directory must enforce exact market scope and separately show joined programmes with unconfirmed market eligibility.');process.exit(1);}
if(!app.includes('Intl.DisplayNames')||!app.includes('o.markets.includes(market)')){console.error('Global country selector or exact-country eligibility filter missing.');process.exit(1);}
if(!app.includes('data-offer-id')||!app.includes("o.status==='verified'")||!app.includes('Promotion source')||!app.includes('Checked: ')||!app.includes('o.markets.includes(market)')){console.error('Offer rendering, provenance, outbound attribution or market filter guard missing.');process.exit(1);}
const match=source.match(/window\.CICAN_OFFERS\s*=\s*(\[[\s\S]*?\]);/);
if(!match){console.error('offers.js must assign a literal JSON-compatible array to window.CICAN_OFFERS.');process.exit(1);}
let offers;try{offers=JSON.parse(match[1]);}catch(e){console.error('Offer catalogue is not valid JSON:',e.message);process.exit(1);}
if(!Array.isArray(offers)){console.error('Offer catalogue must be an array.');process.exit(1);}
const categories=new Set(['fashion','technology','home','travel','software','beauty','sports','pets','office']);
const statuses=new Set(['verified','expired','paused','draft']);const ids=new Set();const errors=[];
const isoDate=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(Date.parse(s+'T00:00:00Z'))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
const https=s=>{try{return new URL(s).protocol==='https:';}catch{return false;}};
for(const [i,o] of offers.entries()){
 const n=i+1;if(!o||typeof o!=='object'||Array.isArray(o)){errors.push('Offer '+n+' must be an object.');continue;}
 for(const field of ['id','merchant','category','title','description','region','url','status'])if(!String(o[field]??'').trim())errors.push('Offer '+n+' missing '+field+'.');
 if(o.id){if(ids.has(o.id))errors.push('Duplicate offer ID: '+o.id);ids.add(o.id);}
 if(o.category&&!categories.has(o.category))errors.push('Offer '+n+' has unsupported category '+o.category+'.');
 if(o.status&&!statuses.has(o.status))errors.push('Offer '+n+' has unsupported status '+o.status+'.');
 if(o.url&&!https(o.url))errors.push('Offer '+n+' destination must use HTTPS.');
 if(o.status==='verified'){
  const gate=publicationGate(o);if(!gate.ready)errors.push('Verified offer '+n+' failed publication gate: '+gate.missing.join('; ')+'.');
  if(o.promotionPermission!==true)errors.push('Verified offer '+n+' needs explicit promotionPermission evidence.');
  if(o.placementApproved!==true)errors.push('Verified offer '+n+' needs explicit placementApproved evidence.');
  if(!Array.isArray(o.markets)||o.markets.length===0)errors.push('Verified offer '+n+' needs a non-empty markets array of ISO country codes.');
  else for(const market of o.markets)if(!/^[A-Z]{2}$/.test(market))errors.push('Offer '+n+' has invalid market code '+market+'.');
  if(!https(o.sourceUrl))errors.push('Verified offer '+n+' needs an HTTPS sourceUrl.');
  if(!isoDate(o.checkedAt))errors.push('Verified offer '+n+' needs checkedAt in YYYY-MM-DD format.');
  if(o.expires&&!isoDate(o.expires))errors.push('Offer '+n+' expiry must use YYYY-MM-DD.');
  if(o.expires&&isoDate(o.expires)&&o.expires<new Date().toISOString().slice(0,10))errors.push('Offer '+n+' is expired but still marked verified.');
 }
 if(o.checkedAt&&!isoDate(o.checkedAt))errors.push('Offer '+n+' checkedAt must use YYYY-MM-DD.');
 if(o.expires&&!isoDate(o.expires))errors.push('Offer '+n+' expiry must use YYYY-MM-DD.');
}
const importer=read('scripts/prepare-offer-import.mjs');
if(!importer.includes("status:'draft'")||!importer.includes('Nothing was added to offers.js or published.'))errors.push('Partner import tool must keep imported records in draft review and never publish automatically.');
const expiryAudit=read('scripts/audit-expiry.mjs');
if(!expiryAudit.includes('Expiring within 7 days')||!expiryAudit.includes('Not checked for over 14 days'))errors.push('Scheduled freshness audit must report expiry and stale checks.');
const config=read('analytics-config.js');
if(!config.includes('CICAN_ANALYTICS_CONFIG'))errors.push('Analytics configuration file is missing its public config object.');
const disclosure=read('disclosure.html');
for(const phrase of ['Affiliate commission is not a customer discount','Prices, availability and eligibility','Codes and promotions','Partner relationships'])if(!disclosure.includes(phrase))errors.push('Affiliate disclosure missing section: '+phrase+'.');
if(!disclosure.includes('rel="canonical"')||!disclosure.includes('name="description"'))errors.push('Affiliate disclosure needs canonical URL and meta description.');
const partnerPage=read('partners.html'), partnerData=read('partners.js');
for(const phrase of ['Programme relationship only','No customer discount implied','Market not confirmed'])if(!partnerPage.includes(phrase)&&!partnerData.includes(phrase))errors.push('Partner directory missing status distinction: '+phrase+'.');
const privacy=read('privacy.html');
if(!privacy.toLowerCase().includes('analytics')||!privacy.toLowerCase().includes('newsletter'))errors.push('Privacy notice must describe analytics and newsletter status.');
const sitemap=read('sitemap.xml');
const css=read('styles.css');
if(!css.includes('.top>nav{display:flex;flex-wrap:wrap')||!css.includes(':focus-visible')||!css.includes('@media(max-width:420px)'))errors.push('Responsive navigation or visible keyboard focus styles are missing.');
if(sitemap.includes('partner-link-check.html'))errors.push('Noindex private partner link checker must not be included in the public sitemap.');
if(!read('partner-link-check.html').includes('name="robots" content="noindex,nofollow"'))errors.push('Private partner link checker must remain noindex/nofollow.');
for(const page of ['partners.html','travel.html','savings-calculator.html','newsletter.html','IRELAND-SHOPPING-GUIDE.html'])if(!sitemap.includes(page))errors.push('Sitemap missing '+page+'.');
for(const file of ['partners.html','travel.html','savings-calculator.html','newsletter.html','IRELAND-SHOPPING-GUIDE.html','terms.html'])if(!read(file).includes('rel="canonical"'))errors.push(file+' is missing a canonical URL.');
if(!read('terms.html').includes('name="description"'))errors.push('Terms page is missing a meta description.');


const travelHub=read('travel.html');
const travelPartners=read('travel-partners.js');
const privateLinkTool=read('partner-link-check.js');
const privateLinkPage=read('partner-link-check.html');
if(!read('scripts/test-partner-link-check.mjs').includes('Partner link checker tests passed'))errors.push('Private partner link checker automated tests are missing.');
if(!privateLinkTool.includes('new URL(input.value.trim())')||!privateLinkTool.includes("u.protocol!=='https:'")||!privateLinkTool.includes('hostAllowed')||!privateLinkTool.includes('window.open')||privateLinkTool.includes('localStorage')||privateLinkTool.includes('fetch(')||privateLinkTool.includes('sendBeacon')||privateLinkTool.includes('XMLHttpRequest'))errors.push('Private partner link checker must validate HTTPS and partner host locally without storing or transmitting links.');
if(!privateLinkPage.includes('not saved, sent to CICAN')||!privateLinkPage.includes('cannot verify approval'))errors.push('Private partner link checker must explain privacy and verification limitations.');

if(!travelHub.includes('travel-partners.html')||!travelPartners.includes("status:'review'")||!travelPartners.includes("status:'blocked'")||!travelPartners.includes('No public booking link enabled'))errors.push('Travel partner page must show readiness and keep unapproved links disabled.');
if(!travelPartners.includes("allowed=new Set(['approved'])")||!travelPartners.includes('p.markets.length>0')||!travelPartners.includes('https:'))errors.push('Travel partner links must require approved status, explicit markets and HTTPS.');

for(const page of ['dublin.html','london.html','paris.html','amsterdam.html','rome.html','berlin.html','madrid.html','lisbon.html','vienna.html']){
 if(!travelHub.includes('href="'+page+'"'))errors.push('Travel hub missing destination link: '+page+'.');
}
if(!travelHub.includes('not live prices or confirmed discounts'))errors.push('Travel hub must distinguish destination guides from live prices and confirmed discounts.');

const publicPages=['index.html','travel.html','travel-partners.html','destinations.html','partners.html','about.html','disclosure.html','privacy.html','terms.html','verification.html','savings-guide.html','savings-calculator.html','newsletter.html','IRELAND-SHOPPING-GUIDE.html', 'dublin.html','london.html','paris.html','amsterdam.html','rome.html','berlin.html','madrid.html','lisbon.html','vienna.html'];
for(const file of publicPages){
 const page=read(file);
 for(const m of page.matchAll(/(?:href|src)="([^"]+)"/g)){
  const value=m[1];if(/^(?:https?:|mailto:|tel:|#|javascript:|data:)/i.test(value))continue;
  const target=decodeURIComponent(value.split(/[?#]/)[0]);if(target&&target!=='./'&&!existsSync(target))errors.push(file+' references missing local asset or page: '+target);
 }
}
const destinationPages=['dublin.html','london.html','paris.html','amsterdam.html','rome.html','berlin.html','madrid.html','lisbon.html','vienna.html'];
for(const file of ['destinations.html',...destinationPages]){
 const page=read(file);
 if(!page.includes('<title>')||!page.includes('</title>'))errors.push(file+' is missing a non-empty title.');
 if(!page.includes('name="description"')||!page.includes('content="'))errors.push(file+' is missing a meta description.');
 if(!page.includes('rel="canonical"'))errors.push(file+' is missing a canonical URL.');
 if(!page.includes('href="destinations.html"'))errors.push(file+' is missing destination-directory navigation.');
 for(const m of page.matchAll(/href="([^"]+)"/g)){
  const href=m[1];if(/^(?:https?:|mailto:|tel:|#|javascript:)/i.test(href))continue;
  const target=decodeURIComponent(href.split(/[?#]/)[0]);if(target&&target!=='./'&&!existsSync(target))errors.push(file+' links to missing local file: '+target);
 }
}
const directory=read('destinations.html');
for(const page of destinationPages)if(!directory.includes('href="'+page+'"'))errors.push('Destination directory missing '+page+'.');
for(const page of destinationPages)if(!sitemap.includes('/'+page+'</loc>'))errors.push('Sitemap missing destination '+page+'.');


// Trust safeguards: prevent accidental data collection or premature launch claims.
const analyticsConfig=read('analytics-config.js');
const newsletterPage=read('newsletter.html');
const privacyPage=read('privacy.html');
const termsPage=read('terms.html');
const disclosurePage=read('disclosure.html');
if(!analyticsConfig.includes("measurementId: ''"))errors.push('Analytics must remain disabled until configuration and privacy review are complete.');
if(/<form\b|type=["']email["']|<input\b/i.test(newsletterPage))errors.push('Newsletter page must not collect email addresses before provider, consent and unsubscribe setup is approved.');
if(!newsletterPage.includes('Subscription is not open yet')||!newsletterPage.includes('No email address is collected'))errors.push('Newsletter page must clearly disclose its inactive, non-collecting status.');
if(!privacyPage.includes('monitored contact email')||!privacyPage.includes('does not collect email addresses'))errors.push('Privacy notice must disclose missing monitored contact and inactive newsletter status.');
if(!termsPage.includes('draft terms')||!termsPage.includes('governing-law provisions'))errors.push('Terms must remain visibly identified as draft until operator details and legal review are complete.');
if(!disclosurePage.includes('Affiliate commission is not a customer discount')||!disclosurePage.includes('Joining an affiliate programme'))errors.push('Affiliate disclosure must distinguish publisher commission from customer savings and placement approval.');


// Homepage keyboard and mobile-navigation safeguards.
if(!html.includes('class="skip-link" href="#main-content"')||!html.includes('<main id="main-content" tabindex="-1">'))errors.push('Homepage must provide a keyboard skip link to the main content.');
if(!html.includes('<details class="menu">')||!html.includes('<summary aria-label="Open navigation">')||!html.includes('<nav aria-label="Main navigation">'))errors.push('Homepage mobile navigation must use an accessible disclosure control and labelled navigation landmark.');
if(!html.includes('aria-live="polite"')||!html.includes('for="search-input"'))errors.push('Homepage search and dynamic offer results must retain accessible labels and announcements.');
if(!read('styles.css').includes('.skip-link:focus')||!read('styles.css').includes('min-height:44px'))errors.push('Keyboard skip link and mobile navigation touch targets must remain visible and usable.');



// Shared page-level accessibility and document-structure checks.
const auditedHtmlPages=['404.html','about.html','dublin.html','london.html','paris.html','amsterdam.html','rome.html','berlin.html','madrid.html','lisbon.html','vienna.html','destinations.html','partners.html','travel.html','travel-partners.html','privacy.html','terms.html','disclosure.html','newsletter.html'];
for(const page of auditedHtmlPages){
 const source=read(page);
 if(!/<title>\s*[^<]+<\/title>/i.test(source))errors.push(page+' must have a non-empty document title.');
 if((source.match(/<main\\b/gi)||[]).length!==1)errors.push(page+' must contain exactly one main landmark.');
 if(/<img\\b[^>]*>/gi.test(source)){for(const tag of source.match(/<img\\b[^>]*>/gi)||[])if(!/\\balt\\s*=/.test(tag))errors.push(page+' contains an image without an alt attribute.');}
 for(const tag of source.match(/<a\\b[^>]*target=["']_blank["'][^>]*>/gi)||[])if(!/\\brel=["'][^"']*noopener/i.test(tag))errors.push(page+' opens a new tab without rel=noopener.');
}

if(errors.length){console.error(errors.join('\n'));process.exit(1);}
console.log('CICAN Discounts validation passed: '+required.length+' required files, '+offers.length+' offer records, verification rules, analytics configuration, privacy notice and sitemap checked.');
