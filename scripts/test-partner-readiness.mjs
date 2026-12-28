import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const source=readFileSync('partner-workspace.js','utf8');
const start=source.indexOf(' function isoDate(s){');
const end=source.indexOf('\n function render()',start);
assert.ok(start>=0&&end>start,'readiness functions must exist');
const readiness=runInNewContext('(()=>{'+source.slice(start,end)+';return readiness})()');
const parserStart=source.indexOf(' function parseMarketChecks(');
const parserEnd=source.indexOf('\n function render()',parserStart);
assert.ok(parserStart>=0&&parserEnd>parserStart,'evidence parsers must exist');
const parsers=runInNewContext('(()=>{'+source.slice(parserStart,parserEnd)+';return {parseMarketChecks,parseOfferChecks}})()');
const marketRow=(code)=>code+'|confirmed|confirmed|confirmed|confirmed|https://example.org/terms|2026-12-28';
const offerRow=(id)=>id+'|€10 off eligible order|confirmed|confirmed|US|Minimum spend €50|2027-01-31|https://example.org/offer|2026-12-28';
assert.deepEqual(Array.from(parsers.parseMarketChecks(marketRow('US')+'\n'+marketRow('IE'))).map(x=>x.country),['US','IE'],'multiple country rows parse');
assert.deepEqual(Array.from(parsers.parseOfferChecks(offerRow('deal-1')+'\n'+offerRow('deal-2'))).map(x=>x.id),['deal-1','deal-2'],'multiple offer rows parse');
assert.throws(()=>parsers.parseMarketChecks(marketRow('US')+'\n'+marketRow('US')),/Duplicate country/);
assert.throws(()=>parsers.parseOfferChecks(offerRow('deal-1')+'\n'+offerRow('deal-1')),/Duplicate offer ID/);
assert.throws(()=>parsers.parseOfferChecks(offerRow('deal-1').replace('https://','http://')),/HTTPS/);
assert.throws(()=>parsers.parseMarketChecks(marketRow('usa')),/7 fields|ISO/);
assert.throws(()=>parsers.parseMarketChecks(marketRow('US').replace('2026-12-28','2026-02-30')),/7 fields|ISO/);
assert.throws(()=>parsers.parseOfferChecks(offerRow('deal-1').replace('2027-01-31','2027-02-30')),/9 fields|HTTPS/);
assert.throws(()=>parsers.parseOfferChecks(offerRow('deal-1').replace('2026-12-28','2026-02-30')),/9 fields|HTTPS/);
const good=()=>({status:'joined',placement:'approved',market:'confirmed',markets:'US',marketChecks:[{country:'US',publisher:'confirmed',customer:'confirmed',availability:'confirmed',placement:'confirmed',evidenceUrl:'https://example.org/terms',checked:'2026-12-28'}]});
const offer=()=>({id:'deal-1',benefit:'€10 off eligible order',permission:'confirmed',trackingStatus:'confirmed',countries:['US'],terms:'Minimum spend €50; exclusions apply',expiry:'2027-01-31',evidenceUrl:'https://example.org/offer',checked:'2026-12-28'});
let r=good(),result=readiness(r);
assert.equal(result.programmeReady,true);assert.equal(result.offerReady,false);assert.equal(result.publicationReady,false);
r.offerChecks=[offer()];result=readiness(r);assert.equal(result.offerReady,true);assert.equal(result.publicationReady,false,'evidence completeness never auto-publishes');
for(const field of ['publisher','customer','availability','placement']){const x=good();x.marketChecks[0][field]='unknown';assert.equal(readiness(x).programmeReady,false,field);}
{const x=good();x.marketChecks[0].customer='denied';assert.equal(readiness(x).programmeReady,false);}
{const x=good();x.marketChecks[0].evidenceUrl='http://example.org';assert.equal(readiness(x).programmeReady,false);}
{const x=good();x.marketChecks[0].checked='2026-02-30';assert.equal(readiness(x).programmeReady,false);}
{const x=good();x.markets='IE';assert.equal(readiness(x).programmeReady,false);}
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
