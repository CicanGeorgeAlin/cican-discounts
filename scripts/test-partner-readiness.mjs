import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const source=readFileSync('partner-workspace.js','utf8');
const isoDeclaration=source.slice(source.indexOf('const ISO_COUNTRIES='),source.indexOf(',KEY=',source.indexOf('const ISO_COUNTRIES=')))+';';
const start=source.indexOf(' function isoDate(s){');
const end=source.indexOf('\n function render()',start);
assert.ok(start>=0&&end>start,'readiness functions must exist');
const readiness=runInNewContext('(()=>{'+isoDeclaration+source.slice(start,end)+';return readiness})()');
const parserStart=source.indexOf(' function parseMarketChecks(');
const parserEnd=source.indexOf('\n function render()',parserStart);
assert.ok(parserStart>=0&&parserEnd>parserStart,'evidence parsers must exist');
const parsers=runInNewContext('(()=>{'+isoDeclaration+source.slice(start,parserEnd)+';return {parseMarketChecks,parseOfferChecks}})()');
const backupValidator=runInNewContext('(()=>{'+isoDeclaration+'const statuses=[\'prospect\',\'applied\',\'invited\',\'joined\',\'paused\',\'declined\',\'terminated\'];'+source.slice(start,source.indexOf('\n function render()',start))+';return validateBackup})()');
const validBackup=()=>({format:'cican-partner-workspace',version:1,records:[{id:'p1',name:'Example Partner',network:'Awin',status:'joined',placement:'unknown',market:'unknown',markets:'US'}]});
assert.equal(backupValidator(validBackup()).length,1,'valid versioned backup imports');
{const d=validBackup();d.extra='unexpected';assert.throws(()=>backupValidator(d),/Unsupported/);}
{const d=validBackup();d.records=Array.from({length:1001},(_,i)=>({id:'p'+i,name:'Partner '+i,status:'joined',placement:'unknown',market:'unknown'}));assert.throws(()=>backupValidator(d),/record count/);}
{const d=validBackup();d.records[0].nextAction='x'.repeat(2001);assert.throws(()=>backupValidator(d),/length limit/);}
{const d=validBackup();d.version=2;assert.throws(()=>backupValidator(d),/Unsupported/);}
{const d=validBackup();d.records.push({...d.records[0]});assert.throws(()=>backupValidator(d),/duplicate ID/);}
{const d=validBackup();d.records[0].unexpected='private';assert.throws(()=>backupValidator(d),/unexpected field/);}
{const d=validBackup();d.records[0].markets='USA';assert.throws(()=>backupValidator(d),/declared markets/);}
{const d=validBackup();d.records[0].marketChecks=[{country:'US',publisher:'confirmed',customer:'confirmed',availability:'confirmed',placement:'confirmed',evidenceUrl:'http://example.org',checked:'2026-12-28'}];assert.throws(()=>backupValidator(d),/country evidence/);}
{const d=validBackup();d.records[0].offerChecks=[{id:'x',benefit:'€5 off',permission:'confirmed',trackingStatus:'confirmed',countries:['US'],terms:'Terms',expiry:'2027-01-31',evidenceUrl:'https://example.org',checked:'2026-02-30'}];assert.throws(()=>backupValidator(d),/offer evidence/);}
{const d=validBackup();d.records[0].marketChecks=[{country:'US',publisher:'confirmed',customer:'confirmed',availability:'confirmed',placement:'confirmed',evidenceUrl:'https://example.org',checked:'2026-12-28',privateTrackingUrl:'https://secret.example'}];assert.throws(()=>backupValidator(d),/country evidence/);}
{const d=validBackup();d.records[0].offerChecks=[{id:'x',benefit:'€5 off',permission:'confirmed',trackingStatus:'confirmed',countries:['US'],terms:'Terms',expiry:'2027-01-31',evidenceUrl:'https://example.org',checked:'2026-12-28',unexpected:'extra'}];assert.throws(()=>backupValidator(d),/offer evidence/);}
const marketRow=(code)=>code+'|confirmed|confirmed|confirmed|confirmed|https://example.org/terms|2026-12-28';
const offerRow=(id)=>id+'|€10 off eligible order|confirmed|confirmed|US|Minimum spend €50|2027-01-31|https://example.org/offer|2026-12-28';
assert.deepEqual(Array.from(parsers.parseMarketChecks(marketRow('US')+'\n'+marketRow('IE'))).map(x=>x.country),['US','IE'],'multiple country rows parse');
assert.deepEqual(Array.from(parsers.parseOfferChecks(offerRow('deal-1')+'\n'+offerRow('deal-2'))).map(x=>x.id),['deal-1','deal-2'],'multiple offer rows parse');
assert.throws(()=>parsers.parseMarketChecks(marketRow('US')+'\n'+marketRow('US')),/Duplicate country/);
assert.throws(()=>parsers.parseOfferChecks(offerRow('deal-1')+'\n'+offerRow('deal-1')),/Duplicate offer ID/);
assert.throws(()=>parsers.parseOfferChecks(offerRow('deal-1').replace('https://','http://')),/HTTPS/);
assert.throws(()=>parsers.parseMarketChecks(marketRow('usa')),/7 fields|ISO/);
assert.throws(()=>parsers.parseMarketChecks(marketRow('ZZ')),/7 fields|ISO/,'unknown two-letter code rejected');
assert.throws(()=>parsers.parseMarketChecks(marketRow('US').replace('2026-12-28','2026-02-30')),/7 fields|ISO/);
assert.throws(()=>parsers.parseOfferChecks(offerRow('deal-1').replace('2027-01-31','2027-02-30')),/9 fields|HTTPS/);
assert.throws(()=>parsers.parseOfferChecks(offerRow('deal-1').replace('2026-12-28','2026-02-30')),/9 fields|HTTPS/);
assert.throws(()=>parsers.parseOfferChecks(offerRow('deal-1').replace('|US|','|ZZ|')),/ISO/,'unknown offer country rejected');
const good=()=>({status:'joined',placement:'approved',market:'confirmed',markets:'US',marketChecks:[{country:'US',publisher:'confirmed',customer:'confirmed',availability:'confirmed',placement:'confirmed',evidenceUrl:'https://example.org/terms',checked:'2026-12-28'}]});
const offer=()=>({id:'deal-1',benefit:'€10 off eligible order',permission:'confirmed',trackingStatus:'confirmed',countries:['US'],terms:'Minimum spend €50; exclusions apply',expiry:'2027-01-31',evidenceUrl:'https://example.org/offer',checked:'2026-12-28'});
let r=good(),result=readiness(r);
assert.equal(result.programmeReady,true);assert.equal(result.offerReady,false);assert.equal(result.publicationReady,false);
r.offerChecks=[offer()];result=readiness(r);assert.equal(result.offerReady,true);assert.equal(result.publicationReady,false,'evidence completeness never auto-publishes');
for(const field of ['publisher','customer','availability','placement']){const x=good();x.marketChecks[0][field]='unknown';assert.equal(readiness(x).programmeReady,false,field);}
{const x=good();x.marketChecks[0].customer='denied';assert.equal(readiness(x).programmeReady,false);}
{const x=good();x.marketChecks[0].evidenceUrl='http://example.org';assert.equal(readiness(x).programmeReady,false);}
{const x=good();x.marketChecks[0].checked='2026-02-30';assert.equal(readiness(x).programmeReady,false);}
{const x=good();x.markets='IE';assert.equal(readiness(x).programmeReady,false)}
{const x=good();x.markets='ZZ';assert.equal(readiness(x).programmeReady,false,'unknown two-letter declared country rejected');}
{const x=good();x.marketChecks.push({...x.marketChecks[0]});assert.equal(readiness(x).programmeReady,false);}
{const x=good();x.status='applied';assert.equal(readiness(x).programmeReady,false);}
{const x=good();x.placement='unknown';assert.equal(readiness(x).programmeReady,false);}
{const x=good();x.marketChecks=[];assert.equal(readiness(x).programmeReady,false);}
const broken=[
 ['benefit',o=>o.benefit=''],['permission unknown',o=>o.permission='unknown'],['permission denied',o=>o.permission='denied'],
 ['tracking unknown',o=>o.trackingStatus='unknown'],['tracking denied',o=>o.trackingStatus='denied'],
 ['no countries',o=>o.countries=[]],['ineligible country',o=>o.countries=['IE']],['bad country',o=>o.countries=['usa']],
 ['terms missing',o=>o.terms=''],['expired',o=>o.expiry='2026-12-27'],['invalid expiry',o=>o.expiry='2026-02-30'],
 ['http evidence',o=>o.evidenceUrl='http://example.org'],['bad checked date',o=>o.checked='2026-02-30']
];
for(const [label,mutate] of broken){const x=good();const o=offer();mutate(o);x.offerChecks=[o];assert.equal(readiness(x).offerReady,false,label+' must block offer readiness');}
{const x=good();x.offerChecks=[offer()];x.marketChecks[0].customer='unknown';assert.equal(readiness(x).offerReady,false,'offer must depend on programme market approval');}
console.log('Partner readiness tests passed: programme gates, positive offer evidence case, 13 offer blockers, multi-row parser checks, duplicate rejection and no-auto-publication safeguard.');

const workspaceHtml=readFileSync('partner-workspace.html','utf8');
assert.match(source,/records=validateBackup\(\{format:'cican-partner-workspace',version:1,records:x\}\)/,'existing local records are fully validated before hydration');
assert.match(source,/storageBlocked=true;storageWarning=/,'invalid local data triggers a recovery warning without replacing stored data');
assert.match(source,/if\(storageBlocked\)\{alert\(/,'editing is blocked while existing local data is invalid');
assert.match(source,/storageBlocked=false;storageDataUnavailable=false;storageWarning='';save\(\)/,'a valid backup can explicitly recover the workspace');
assert.match(workspaceHtml,/id="storage-warning"[^>]*role="alert"/,'workspace exposes an accessible recovery warning');
console.log('Local workspace hydration safety tests passed.');

assert.match(source,/try\{localStorage\.setItem\(KEY,JSON\.stringify\(records\)\);render\(\);return true\}catch\(err\)/,'storage write failures are caught and surfaced');
assert.match(source,/if\(save\(\)\)\$\('partner-editor'\)\.hidden=true/,'editor remains open when saving fails');
assert.match(source,/format:'cican-partner-workspace',version:1,records/,'exports use the versioned validated backup envelope');
assert.equal(backupValidator({format:'cican-partner-workspace',version:1,records:[]}).length,0,'empty workspace backups are valid');
console.log('Workspace save and backup recovery safeguards passed.');
assert.match(source,/window\.addEventListener\('storage',event=>\{/,'cross-tab storage changes are detected');
assert.match(source,/event\.key!==KEY/,'only the partner workspace storage key triggers cross-tab protection');
assert.match(source,/Another browser tab changed or removed this partner workspace/,'cross-tab changes pause editing with a clear recovery warning');
assert.match(source,/storageBlocked=true;storageWarning=/,'cross-tab conflicts block further writes in the stale tab');
console.log('Cross-tab overwrite protection tests passed.');
assert.match(source,/storageDataUnavailable=false/,'workspace distinguishes unavailable saved data from ordinary save conflicts');
assert.match(source,/if\(storageDataUnavailable\)\{alert\(/,'empty exports are blocked when original saved data could not be read');
assert.match(source,/storageBlocked=false;storageDataUnavailable=false;storageWarning='';save\(\)/,'successful backup import clears the unavailable-data state');
console.log('Workspace recovery export safeguards passed.');
