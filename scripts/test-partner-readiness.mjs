import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source=readFileSync('partner-workspace.js','utf8');
const start=source.indexOf(' function readiness(r){');
const end=source.indexOf('\n function render()',start);
assert.ok(start>=0&&end>start,'readiness function must exist');
const readiness=runInNewContext('('+source.slice(start,end).trim()+')');

const good=()=>({status:'joined',placement:'approved',market:'confirmed',markets:'US',marketChecks:[{country:'US',publisher:'confirmed',customer:'confirmed',availability:'confirmed',placement:'confirmed',evidenceUrl:'https://example.org/terms',checked:'2026-12-28'}]});
let result=readiness(good());
assert.equal(result.programmeReady,true);
assert.deepEqual(Array.from(result.validCountries),['US']);
assert.equal(result.offerReady,false,'programme readiness must never imply customer-offer readiness');

for(const field of ['publisher','customer','availability','placement']){
 const r=good();r.marketChecks[0][field]='unknown';
 assert.equal(readiness(r).programmeReady,false,field+' unknown must block readiness');
}
{
 const r=good();r.marketChecks[0].customer='denied';assert.equal(readiness(r).programmeReady,false);
}
{
 const r=good();r.marketChecks[0].evidenceUrl='http://example.org';assert.equal(readiness(r).programmeReady,false);
}
{
 const r=good();r.marketChecks[0].checked='2026-02-30';assert.equal(readiness(r).programmeReady,false);
}
{
 const r=good();r.markets='IE';assert.equal(readiness(r).programmeReady,false);
}
{
 const r=good();r.marketChecks.push({...r.marketChecks[0]});assert.equal(readiness(r).programmeReady,false);
}
{
 const r=good();r.status='applied';assert.equal(readiness(r).programmeReady,false);
}
{
 const r=good();r.placement='unknown';assert.equal(readiness(r).programmeReady,false);
}
{
 const r=good();r.marketChecks=[];assert.equal(readiness(r).programmeReady,false);
}
console.log('Partner readiness tests passed: positive case plus 12 blocking/safety assertions.');
