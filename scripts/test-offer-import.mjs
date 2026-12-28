import { mkdtempSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';

const importer=resolve('scripts/prepare-offer-import.mjs');
const dir=mkdtempSync(join(tmpdir(),'cican-offer-import-'));
const today=new Date().toISOString().slice(0,10);
const future=new Date(Date.now()+30*86400000).toISOString().slice(0,10);
const base={
 id:'test-trip-001',merchant:'Example Travel',category:'travel',
 title:'Example hotel offer',description:'Test record only',region:'United Kingdom',
 markets:['GB','IE'],url:'https://example.com/offer',
 sourceUrl:'https://example.com/source',status:'verified',
 checkedAt:today,expires:future,affiliate:true
};
function run(name,rows,expectedStatus){
 const input=join(dir,name+'.json');
 const output=join(dir,'offers-import-review.json');
 if(existsSync(output))rmSync(output);
 writeFileSync(input,JSON.stringify(rows));
 const result=spawnSync(process.execPath,[importer,input],{cwd:dir,encoding:'utf8'});
 assert.equal(result.status,expectedStatus,name+': '+(result.stderr||result.stdout));
 return {result,output};
}
try{
 const valid=run('valid',[base],0);
 const prepared=JSON.parse(readFileSync(valid.output,'utf8'));
 assert.equal(prepared.offers.length,1);
 assert.equal(prepared.offers[0].status,'draft','Importer must force draft status');
 assert.deepEqual(prepared.offers[0].markets,['GB','IE']);

 const wrapped=run('wrapped',{offers:[{...base,id:'wrapped-001'}]},0);
 assert.equal(JSON.parse(readFileSync(wrapped.output,'utf8')).offers[0].id,'wrapped-001');

 const duplicate=run('duplicate',[base,{...base}],1);
 assert.equal(existsSync(duplicate.output),false,'Duplicate IDs must not write output');

 const noMarkets=run('no-markets',[{...base,markets:[]}],1);
 assert.equal(existsSync(noMarkets.output),false,'Missing markets must not write output');

 const insecure=run('insecure-url',[{...base,url:'http://example.com'}],1);
 assert.equal(existsSync(insecure.output),false,'HTTP destinations must be rejected');

 const badCategory=run('bad-category',[{...base,category:'misc'}],1);
 assert.equal(existsSync(badCategory.output),false,'Unsupported categories must be rejected');

 const badDate=run('bad-date',[{...base,checkedAt:'2026-02-30'}],1);
 assert.equal(existsSync(badDate.output),false,'Impossible calendar dates must be rejected');

 const expired=run('expired',[{...base,expires:'2020-01-01'}],1);
 assert.equal(existsSync(expired.output),false,'Expired offers must be rejected');

 const malformed=run('malformed',[null],1);
 assert.equal(existsSync(malformed.output),false,'Malformed records must not write output');

 console.log('Offer importer tests passed: valid array/wrapped inputs stay draft; duplicate IDs, missing markets, HTTP URLs, unsupported categories, impossible dates, expired offers and malformed records are rejected without output.');
}finally{
 rmSync(dir,{recursive:true,force:true});
}
