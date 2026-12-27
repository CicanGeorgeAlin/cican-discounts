import { readFileSync, appendFileSync } from 'node:fs';

const source=readFileSync('offers.js','utf8');
const match=source.match(/window\.CICAN_OFFERS\s*=\s*(\[[\s\S]*?\]);/);
if(!match){console.error('Could not parse CICAN_OFFERS catalogue.');process.exit(1);}
let offers;
try{offers=JSON.parse(match[1]);}catch(error){console.error('Offer catalogue JSON is invalid:',error.message);process.exit(1);}
const today=new Date();today.setUTCHours(0,0,0,0);
const date=s=>/^\d{4}-\d{2}-\d{2}$/.test(s||'')?new Date(s+'T00:00:00Z'):null;
const rows=[];
for(const offer of offers){
 if(!offer||offer.status!=='verified')continue;
 const expiry=offer.expires?date(offer.expires):null;
 const checked=date(offer.checkedAt||'');
 const days=expiry?Math.floor((expiry-today)/86400000):null;
 const stale=checked?Math.floor((today-checked)/86400000):null;
 if(days!==null&&days<0)rows.push({kind:'Expired',offer,days});
 else if(days!==null&&days<=7)rows.push({kind:'Expiring within 7 days',offer,days});
 if(stale!==null&&stale>14)rows.push({kind:'Not checked for over 14 days',offer,days:stale});
}
const summary=rows.length?rows.map(r=>'- **'+r.kind+'** — '+r.offer.merchant+' ('+r.offer.id+'): '+(r.kind==='Not checked for over 14 days'?r.days+' days since last check':(r.days<0?Math.abs(r.days)+' days ago':r.days+' days remaining'))).join('\n'):'No verified offers are expired, expiring within 7 days or more than 14 days since their last check.';
console.log(summary);
if(process.env.GITHUB_STEP_SUMMARY)appendFileSync(process.env.GITHUB_STEP_SUMMARY,'## CICAN Discounts offer freshness audit\n\n'+summary+'\n\nThis is a review report only. It does not change or remove offers.\n');
