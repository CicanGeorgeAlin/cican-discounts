import { mkdtempSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';

const importer=resolve('scripts/prepare-offer-import.mjs');
const dir=mkdtempSync(join(tmpdir(),'cican-offer-import-'));
try{
 const valid=[{
  id:'test-trip-001',merchant:'Example Travel',category:'travel',
  title:'Example hotel offer',description:'Test record only',region:'United Kingdom',
  markets:['GB','IE'],url:'https://example.com/offer',
  sourceUrl:'https://example.com/source',status:'verified',
  checkedAt:'2026-12-28',expires:'2027-01-31',affiliate:true
 }];
 const input=join(dir,'valid.json');
 writeFileSync(input,JSON.stringify(valid));
 const ok=spawnSync(process.execPath,[importer,input],{cwd:dir,encoding:'utf8'});
 assert.equal(ok.status,0,ok.stderr||ok.stdout);
 const output=JSON.parse(readFileSync(join(dir,'offers-import-review.json'),'utf8'));
 assert.equal(output.offers.length,1);
 assert.equal(output.offers[0].status,'draft','Importer must force draft status');
 assert.deepEqual(output.offers[0].markets,['GB','IE']);

 rmSync(join(dir,'offers-import-review.json'));\n const invalid=join(dir,'invalid.json');
 writeFileSync(invalid,JSON.stringify([{...valid[0],markets:[],url:'http://example.com'}]));
 const bad=spawnSync(process.execPath,[importer,invalid],{cwd:dir,encoding:'utf8'});
 assert.notEqual(bad.status,0,'Invalid input must fail');
 assert.equal(existsSync(join(dir,'offers-import-review.json')),false,'Invalid input must not write review output');
 console.log('Offer importer tests passed: valid records remain draft; invalid markets/HTTP URLs are rejected without output.');
}finally{
 rmSync(dir,{recursive:true,force:true});
}
