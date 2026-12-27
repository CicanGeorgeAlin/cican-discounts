import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const inputPath=process.argv[2];
if(!inputPath){
 console.error('Usage: node scripts/prepare-offer-import.mjs <partner-export.json>');
 process.exit(1);
}
let raw;
try{raw=JSON.parse(readFileSync(resolve(inputPath),'utf8'));}catch(error){
 console.error('Could not read valid JSON input:',error.message);
 process.exit(1);
}
const rows=Array.isArray(raw)?raw:raw.offers;
if(!Array.isArray(rows)){
 console.error('Input must be a JSON array or an object containing an offers array.');
 process.exit(1);
}
const categories=new Set(['fashion','technology','home','travel','software','beauty','sports','pets','office']);
const errors=[];
const seen=new Set();
const https=value=>{try{return new URL(value).protocol==='https:';}catch{return false;}};
const isoDate=value=>typeof value==='string'&&/^\\d{4}-\\d{2}-\\d{2}$/.test(value)&&!Number.isNaN(Date.parse(value+'T00:00:00Z'))&&new Date(value+'T00:00:00Z').toISOString().slice(0,10)===value;
const prepared=rows.map((row,index)=>{
 const n=index+1;
 if(!row||typeof row!=='object'||Array.isArray(row)){errors.push('Record '+n+' must be an object.');return null;}
 const item={
  id:String(row.id??'').trim(),
  merchant:String(row.merchant??'').trim(),
  category:String(row.category??'').trim().toLowerCase(),
  title:String(row.title??'').trim(),
  description:String(row.description??'').trim(),
  region:String(row.region??'').trim(),
  markets:Array.isArray(row.markets)?[...new Set(row.markets.map(x=>String(x).trim().toUpperCase()))]:[],
  url:String(row.url??'').trim(),
  sourceUrl:String(row.sourceUrl??'').trim(),
  status:'draft',
  checkedAt:String(row.checkedAt??'').trim(),
  expires:String(row.expires??'').trim(),
  code:String(row.code??'').trim(),
  conditions:String(row.conditions??'').trim(),
  affiliate:Boolean(row.affiliate)
 };
 for(const key of ['id','merchant','category','title','description','region','url','sourceUrl'])if(!item[key])errors.push('Record '+n+' missing '+key+'.');
 if(item.id){if(seen.has(item.id))errors.push('Duplicate ID: '+item.id);seen.add(item.id);}
 if(item.category&&!categories.has(item.category))errors.push('Record '+n+' has unsupported category '+item.category+'.');
 if(item.markets.length===0)errors.push('Record '+n+' needs explicit eligible markets.');
 for(const market of item.markets)if(!/^[A-Z]{2}$/.test(market))errors.push('Record '+n+' has invalid country code '+market+'.');
 if(item.url&&!https(item.url))errors.push('Record '+n+' destination must use HTTPS.');
 if(item.sourceUrl&&!https(item.sourceUrl))errors.push('Record '+n+' source must use HTTPS.');
 if(item.checkedAt&&!isoDate(item.checkedAt))errors.push('Record '+n+' checkedAt must be YYYY-MM-DD.');
 if(item.expires&&!isoDate(item.expires))errors.push('Record '+n+' expires must be YYYY-MM-DD.');
 if(item.expires&&isoDate(item.expires)&&item.expires<new Date().toISOString().slice(0,10))errors.push('Record '+n+' is already expired.');
 return item;
}).filter(Boolean);
if(errors.length){
 console.error('Import review failed; no output file written.\\n'+errors.join('\\n'));
 process.exit(1);
}
const output={generatedAt:new Date().toISOString(),notice:'Review only. Every record is draft and must be independently checked before any manual publication.',offers:prepared};
writeFileSync(resolve('offers-import-review.json'),JSON.stringify(output,null,2)+'\\n',{flag:'w'});
console.log('Prepared '+prepared.length+' draft offer record(s) in offers-import-review.json. Nothing was added to offers.js or published.');
