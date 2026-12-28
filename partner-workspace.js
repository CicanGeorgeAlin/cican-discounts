(()=>{
 const ISO_COUNTRIES=new Set(["AD","AE","AF","AG","AI","AL","AM","AO","AQ","AR","AS","AT","AU","AW","AX","AZ","BA","BB","BD","BE","BF","BG","BH","BI","BJ","BL","BM","BN","BO","BQ","BR","BS","BT","BV","BW","BY","BZ","CA","CC","CD","CF","CG","CH","CI","CK","CL","CM","CN","CO","CR","CU","CV","CW","CX","CY","CZ","DE","DJ","DK","DM","DO","DZ","EC","EE","EG","EH","ER","ES","ET","FI","FJ","FK","FM","FO","FR","GA","GB","GD","GE","GF","GG","GH","GI","GL","GM","GN","GP","GQ","GR","GS","GT","GU","GW","GY","HK","HM","HN","HR","HT","HU","ID","IE","IL","IM","IN","IO","IQ","IR","IS","IT","JE","JM","JO","JP","KE","KG","KH","KI","KM","KN","KP","KR","KW","KY","KZ","LA","LB","LC","LI","LK","LR","LS","LT","LU","LV","LY","MA","MC","MD","ME","MF","MG","MH","MK","ML","MM","MN","MO","MP","MQ","MR","MS","MT","MU","MV","MW","MX","MY","MZ","NA","NC","NE","NF","NG","NI","NL","NO","NP","NR","NU","NZ","OM","PA","PE","PF","PG","PH","PK","PL","PM","PN","PR","PS","PT","PW","PY","QA","RE","RO","RS","RU","RW","SA","SB","SC","SD","SE","SG","SH","SI","SJ","SK","SL","SM","SN","SO","SR","SS","ST","SV","SX","SY","SZ","TC","TD","TF","TG","TH","TJ","TK","TL","TM","TN","TO","TR","TT","TV","TW","TZ","UA","UG","UM","US","UY","UZ","VA","VC","VE","VG","VI","VN","VU","WF","WS","YE","YT","ZA","ZM","ZW"]),KEY='cican-discounts-partner-workspace-v1',statuses=['prospect','applied','invited','joined','paused','declined','terminated'], $=id=>document.getElementById(id);
 const starterRecords=[
 {id:'awin-elah-ring',name:'Elah Ring',network:'Awin',status:'joined',placement:'unknown',market:'unknown',markets:'US',nextAction:'Confirm approved website/deal placement, authorised assets or codes, and customer eligibility. No medical or guaranteed health claims.',evidence:'AFFILIATE-PARTNER-REGISTER.md — Awin programme screenshot summary; US publisher region stated.',checked:'2026-12-27'},
 {id:'awin-slaygo-hair',name:'SlayGo Hair',network:'Awin',status:'joined',placement:'unknown',market:'unknown',markets:'US',nextAction:'Confirm commission group, cookie duration, customer destinations and authorised offer/code. Paid-search brand restrictions apply.',evidence:'AFFILIATE-PARTNER-REGISTER.md — Awin programme screenshot and supplied terms summary.',checked:'2026-12-27'},
 {id:'awin-world-businesses-for-sale',name:'World Businesses for Sale',network:'Awin',status:'joined',placement:'unknown',market:'unknown',markets:'',nextAction:'Clarify commission basis, bonus thresholds, eligible countries, qualifying conversion and AWN10 authorisation.',evidence:'AFFILIATE-PARTNER-REGISTER.md — invitation and supplied programme terms summary.',checked:'2026-12-27'},
 {id:'direct-tripcom',name:'Trip.com',network:'Direct affiliate programme',status:'joined',placement:'unknown',market:'unknown',markets:'',nextAction:'Welcome email received. Sign in and confirm site approval, coupon/deals placement, countries, commission, payout and tracking rules. Keep Alliance ID private.',evidence:'Founder-supplied welcome email screenshot dated 2026-12-28; says affiliate platform and tools can now be accessed.',checked:'2026-12-28'},
 {id:'direct-viator',name:'Viator',network:'Direct affiliate programme',status:'joined',placement:'unknown',market:'unknown',markets:'',nextAction:'Partner tools overview is accessible: Affiliate Links, Viator Shop, Viator Selector, Widgets and Banners. First affiliate link created for Big Bus Tours Dublin — Hop-on Hop-off Tour (product 76386P1); founder confirmed destination page opens successfully on 2026-12-28. Keep full tracking URL and publisher ID private. Verify commission attribution, CICAN Discounts site/coupon-deals permission, payout and eligible countries before promotion.',evidence:'Founder-supplied welcome email and dashboard screenshots dated 2026-12-28; tools overview shows Affiliate Links, Viator Shop, Selector, Widgets and Banners. Founder supplied a tracked Big Bus Tours Dublin affiliate link and confirmed its destination page works; private URL and publisher ID are not stored.',checked:'2026-12-28'},
 {id:'direct-omio',name:'Omio',network:'Direct affiliate programme',status:'joined',placement:'unknown',market:'unknown',markets:'',nextAction:'Welcome email received. Confirm account access, website approval, allowed coupon/deals placements, commission, attribution, payout and eligible countries.',evidence:'Founder-supplied welcome email screenshot dated 2026-12-28; thanks publisher for becoming an Omio Affiliate.',checked:'2026-12-28'},
 {id:'impact-marketplace',name:'impact.com Marketplace',network:'impact.com',status:'applied',placement:'unknown',market:'unknown',markets:'',nextAction:'Marketplace application was in review. Recheck status; finance setup and individual advertiser approvals are separate.',evidence:'AFFILIATE-PARTNER-REGISTER.md — marketplace dashboard evidence summary.',checked:'2026-12-28'}
];
let records=[],storageBlocked=false,storageWarning='',storageDataUnavailable=false;try{const raw=localStorage.getItem(KEY);if(raw===null){records=starterRecords;localStorage.setItem(KEY,JSON.stringify(records))}else{const x=JSON.parse(raw);records=validateBackup({format:'cican-partner-workspace',version:1,records:x})}}catch(err){storageBlocked=true;storageDataUnavailable=true;storageWarning='Existing browser data could not be safely validated or accessed. Nothing was overwritten. Export or recover a known-good backup, then import it to resume editing. Details: '+err.message;records=[]}
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function marketSummary(r){const rows=Array.isArray(r.marketChecks)?r.marketChecks:[];if(!rows.length)return 'No country checks recorded';return rows.map(x=>x.country+': '+[x.publisher,x.customer,x.availability,x.placement].join('/')+' · '+(x.checked||'undated')).join(' | ')}
 function isoDate(s){return typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(Date.parse(s+'T00:00:00Z'))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s}
 function readiness(r){
  const missing=[];
  if(r.status!=='joined')missing.push('Affiliate programme relationship is not marked joined.');
  if(r.placement!=='approved')missing.push('Overall placement permission is not confirmed.');
  if(r.market!=='confirmed')missing.push('Overall market eligibility is not confirmed.');
  const declared=String(r.markets||'').split(',').map(x=>x.trim()).filter(Boolean);
  if(declared.some(x=>!ISO_COUNTRIES.has(x)))missing.push('Declared country list contains an invalid ISO country code.');
  const rows=Array.isArray(r.marketChecks)?r.marketChecks:[];
  const validCountries=[],seen=new Set(),counts=new Map();
  for(const row of rows){const code=typeof row.country==='string'?row.country:'';counts.set(code,(counts.get(code)||0)+1);}
  if(!rows.length)missing.push('No country-by-country evidence rows recorded.');
  for(const x of rows){
   const country=typeof x.country==='string'?x.country:'',countryValid=ISO_COUNTRIES.has(country);
   if(!countryValid)missing.push('A country check has an invalid ISO country code.');
   if(seen.has(country))missing.push(country+': duplicate country check.');
   seen.add(country);
   if(countryValid&&!declared.includes(country))missing.push(country+': country is not included in the declared partner market list.');
   const incomplete=['publisher','customer','availability','placement'].filter(k=>x[k]!=='confirmed');
   const validUrl=typeof x.evidenceUrl==='string'&&/^https:\/\//.test(x.evidenceUrl),validDate=isoDate(x.checked);
   if(countryValid&&counts.get(country)===1&&!incomplete.length&&validUrl&&validDate&&declared.includes(country))validCountries.push(country);
   else missing.push((country||'Unknown country')+': '+(incomplete.length?'needs confirmed '+incomplete.join(', '):'')+(!validUrl?' missing valid HTTPS evidence URL':'')+(!validDate?' missing valid check date':''));
  }
  if(!validCountries.length)missing.push('No country currently passes all four checks with dated HTTPS evidence.');
  const programmeReady=missing.length===0,offerChecks=Array.isArray(r.offerChecks)?r.offerChecks:[];
  const offers=offerChecks.map((o,i)=>{
   const issues=[],countries=Array.isArray(o.countries)?o.countries:[];
   if(!String(o.benefit||'').trim())issues.push('actual customer benefit missing');
   if(o.permission!=='confirmed')issues.push('promotion permission not confirmed');
   if(o.trackingStatus!=='confirmed')issues.push('approved tracking destination not confirmed');
   if(!countries.length)issues.push('eligible countries missing');
   for(const c of countries)if(!validCountries.includes(c))issues.push(c+' is not a country passing programme checks');
   if(new Set(countries).size!==countries.length)issues.push('duplicate country code');
   if(!String(o.terms||'').trim())issues.push('material terms missing');
   if(!isoDate(o.expiry)||o.expiry<new Date().toISOString().slice(0,10))issues.push('expiry missing, invalid or already passed');
   if(typeof o.evidenceUrl!=='string'||!/^https:\/\//.test(o.evidenceUrl))issues.push('HTTPS evidence URL missing');
   if(!isoDate(o.checked))issues.push('valid evidence check date missing');
   return {id:o.id||('Offer '+(i+1)),complete:programmeReady&&issues.length===0,missing:issues};
  });
  const offerReady=offers.length>0&&offers.every(o=>o.complete);
  const offerMissing=offers.length?offers.flatMap(o=>o.complete?[]:[o.id+': '+o.missing.join('; ')]):['No offer evidence rows recorded.'];
  return {programmeReady,validCountries,missing,offerReady,offers,offerMissing,publicationReady:false};
 }
 function parseMarketChecks(raw){
  const result=[];
  for(const line of String(raw||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean)){
   const p=line.split('|').map(x=>x.trim());
   if(p.length!==7||!ISO_COUNTRIES.has(p[0])||p.slice(1,5).some(x=>!['confirmed','denied','unknown'].includes(x))||!/^https:\/\//.test(p[5])||!isoDate(p[6]))throw Error('Each country check needs 7 fields: ISO code|publisher|customer|availability|placement|HTTPS evidence URL|YYYY-MM-DD. Use confirmed, denied or unknown for each status.');
   if(result.some(x=>x.country===p[0]))throw Error('Duplicate country code: '+p[0]);
   result.push({country:p[0],publisher:p[1],customer:p[2],availability:p[3],placement:p[4],evidenceUrl:p[5],checked:p[6]});
  }
  return result;
 }
 function parseOfferChecks(raw){
  const result=[];
  for(const line of String(raw||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean)){
   const p=line.split('|').map(x=>x.trim());
   if(p.length!==9||!p[0]||!['confirmed','denied','unknown'].includes(p[2])||!['confirmed','denied','unknown'].includes(p[3])||!/^https:\/\//.test(p[7])||!isoDate(p[6])||!isoDate(p[8]))throw Error('Each offer row needs 9 fields: ID|actual customer benefit|permission status|tracking destination status|ISO countries comma-separated|terms|expiry YYYY-MM-DD|HTTPS evidence URL|checked YYYY-MM-DD.');
   const countries=p[4].split(',').map(x=>x.trim()).filter(Boolean);
   if(countries.some(x=>!ISO_COUNTRIES.has(x))||new Set(countries).size!==countries.length)throw Error('Offer countries must be unique two-letter uppercase ISO codes.');
   if(result.some(x=>x.id===p[0]))throw Error('Duplicate offer ID: '+p[0]);
   result.push({id:p[0],benefit:p[1],permission:p[2],trackingStatus:p[3],countries,terms:p[5],expiry:p[6],evidenceUrl:p[7],checked:p[8]});
  }
  return result;
 }
 function validateBackup(d){
  if(!d||typeof d!=='object'||Array.isArray(d)||Object.keys(d).some(k=>!['format','version','records'].includes(k))||d.format!=='cican-partner-workspace'||d.version!==1||!Array.isArray(d.records)||d.records.length>1000)throw Error('Unsupported backup format, version or record count (maximum 1,000).');
  const ids=new Set(),allowed=['id','name','network','status','placement','market','markets','marketChecks','offerChecks','nextAction','evidence','checked'];
  for(const [i,r] of d.records.entries()){
   const label='Record '+(i+1);
   if(!r||typeof r!=='object'||Array.isArray(r)||Object.keys(r).some(k=>!allowed.includes(k)))throw Error(label+': invalid object or unexpected field.');
   if(typeof r.id!=='string'||!r.id.trim()||r.id.length>120||ids.has(r.id))throw Error(label+': missing, oversized or duplicate ID.');
   ids.add(r.id);
   if(typeof r.name!=='string'||!r.name.trim()||r.name.length>200)throw Error(label+': name is missing or invalid.');
   for(const k of ['network','markets','nextAction','evidence','checked'])if(r[k]!==undefined&&(typeof r[k]!=='string'||r[k].length>(k==='nextAction'||k==='evidence'?2000:500)))throw Error(label+': '+k+' must be text within its length limit.');
   if(!statuses.includes(r.status)||!['approved','denied','unknown'].includes(r.placement)||!['confirmed','denied','unknown'].includes(r.market))throw Error(label+': invalid relationship, placement or market status.');
   const codes=String(r.markets||'').split(',').map(x=>x.trim()).filter(Boolean);
   if(codes.some(x=>!ISO_COUNTRIES.has(x))||new Set(codes).size!==codes.length)throw Error(label+': declared markets must be unique two-letter uppercase ISO codes.');
   if(r.checked&&!isoDate(r.checked))throw Error(label+': invalid last-checked date.');
   if(r.marketChecks!==undefined){
    if(!Array.isArray(r.marketChecks)||r.marketChecks.length>250)throw Error(label+': marketChecks must be an array of at most 250 rows.');
    const seen=new Set();
    for(const x of r.marketChecks){
     if(!x||typeof x!=='object'||Array.isArray(x)||Object.keys(x).some(k=>!['country','publisher','customer','availability','placement','evidenceUrl','checked'].includes(k))||!ISO_COUNTRIES.has(x.country||'')||seen.has(x.country)||!['publisher','customer','availability','placement'].every(k=>['confirmed','denied','unknown'].includes(x[k]))||typeof x.evidenceUrl!=='string'||x.evidenceUrl.length>2000||!/^https:\/\//.test(x.evidenceUrl)||!isoDate(x.checked))throw Error(label+': invalid or duplicate country evidence row.');
     seen.add(x.country);
    }
   }
   if(r.offerChecks!==undefined){
    if(!Array.isArray(r.offerChecks)||r.offerChecks.length>500)throw Error(label+': offerChecks must be an array of at most 500 rows.');
    const seen=new Set();
    for(const x of r.offerChecks){
     if(!x||typeof x!=='object'||Array.isArray(x)||Object.keys(x).some(k=>!['id','benefit','permission','trackingStatus','countries','terms','expiry','evidenceUrl','checked'].includes(k))||typeof x.id!=='string'||!x.id.trim()||x.id.length>120||seen.has(x.id)||typeof x.benefit!=='string'||x.benefit.length>1000||!['confirmed','denied','unknown'].includes(x.permission)||!['confirmed','denied','unknown'].includes(x.trackingStatus)||!Array.isArray(x.countries)||x.countries.length>250||x.countries.some(v=>typeof v!=='string'||!ISO_COUNTRIES.has(v))||new Set(x.countries).size!==x.countries.length||typeof x.terms!=='string'||x.terms.length>3000||!isoDate(x.expiry)||typeof x.evidenceUrl!=='string'||x.evidenceUrl.length>2000||!/^https:\/\//.test(x.evidenceUrl)||!isoDate(x.checked))throw Error(label+': invalid or duplicate offer evidence row.');
     seen.add(x.id);
    }
   }
  }
  return d.records;
 }
 function render(){const warning=$('storage-warning');warning.hidden=!storageBlocked;warning.textContent=storageBlocked?storageWarning:'';const report=records.map(r=>({record:r,result:readiness(r)}));$('readiness-report').innerHTML=report.map(({record:r,result:x})=>'<article class=\"readiness-card\"><h3>'+esc(r.name)+'</h3><p><strong>Programme setup:</strong> '+(x.programmeReady?'Ready for offer review':'Not ready')+'</p><p><strong>Countries passing checks:</strong> '+esc(x.validCountries.join(', ')||'None')+'</p><ul>'+x.missing.map(m=>'<li>'+esc(m)+'</li>').join('')+'</ul><p><strong>Offer evidence:</strong> '+(x.offerReady?'Evidence complete — manual publication review still required':'Not complete')+'</p><ul>'+x.offerMissing.map(m=>'<li>'+esc(m)+'</li>').join('')+'</ul><p><strong>Publication:</strong> Always manual; workspace never publishes an offer.</p></article>').join('')||'<p>No partner records to assess.</p>';$('readiness-summary').textContent=report.filter(x=>x.result.programmeReady).length+' programme(s) ready for offer review · '+report.filter(x=>!x.result.programmeReady).length+' need evidence · '+report.reduce((n,x)=>n+x.result.offers.filter(o=>o.complete).length,0)+' customer offer(s) evidence-complete (manual review still required).';const f=$('status-filter').value,q=$('partner-search').value.toLowerCase().trim(),shown=records.filter(r=>(f==='all'||r.status===f)&&[r.name,r.network,r.nextAction].join(' ').toLowerCase().includes(q));$('workspace-stats').innerHTML=[['Total',records.length],['Joined',records.filter(r=>r.status==='joined').length],['Applied',records.filter(r=>r.status==='applied').length],['Need review',records.filter(r=>r.placement!=='approved'||r.market!=='confirmed'||!r.evidence).length]].map(([k,v])=>'<div class="workspace-stat"><strong>'+v+'</strong><span>'+k+'</span></div>').join('');$('partner-records').innerHTML=shown.map(r=>'<article class="workspace-record"><div><span class="workspace-status">'+esc(r.status)+'</span><h3>'+esc(r.name)+'</h3><p>'+esc(r.network||'Network not specified')+'</p><p>Placement: '+esc(r.placement)+' · Market evidence: '+esc(r.market)+' · Countries: '+esc(r.markets||'Not recorded')+'</p><p>Country checks: '+esc(marketSummary(r))+'</p><p>Next: '+esc(r.nextAction||'No next action recorded')+'</p><small>Evidence: '+esc(r.evidence||'Missing')+' · Checked: '+esc(r.checked||'Not recorded')+'</small></div><button data-edit="'+esc(r.id)+'">Edit</button></article>').join('');$('workspace-empty').hidden=shown.length>0}
 function edit(r){$('partner-editor').hidden=false;$('editor-title').textContent=r?'Edit partner':'Add partner';$('record-id').value=r?.id||'';$('partner-name').value=r?.name||'';$('partner-network').value=r?.network||'';$('relationship-status').value=r?.status||'prospect';$('placement-status').value=r?.placement||'unknown';$('market-status').value=r?.market||'unknown';$('market-codes').value=r?.markets||'';$('next-action').value=r?.nextAction||'';$('evidence-ref').value=r?.evidence||'';$('checked-date').value=r?.checked||'';$('market-checks').value=(r?.marketChecks||[]).map(x=>[x.country,x.publisher,x.customer,x.availability,x.placement,x.evidenceUrl,x.checked].join('|')).join('\n');$('offer-checks').value=(r?.offerChecks||[]).map(x=>[x.id,x.benefit,x.permission,x.trackingStatus,(x.countries||[]).join(','),x.terms,x.expiry,x.evidenceUrl,x.checked].join('|')).join('\n');$('delete-record').hidden=!r;$('partner-editor').scrollIntoView({behavior:'smooth'})}
 const save=()=>{if(storageBlocked){alert('Editing is paused because existing browser data failed validation. Import a valid backup to recover safely.');return false}try{localStorage.setItem(KEY,JSON.stringify(records));render();return true}catch(err){storageBlocked=true;storageWarning='The browser could not save workspace changes. Your existing saved data has not been confirmed updated. Export a backup if possible, check browser storage availability, and retry. Details: '+err.message;render();alert('Save failed. The workspace is now paused to protect existing data.');return false}};
 $('add-partner').onclick=()=>edit(null);$('close-editor').onclick=()=>$('partner-editor').hidden=true;$('status-filter').onchange=render;$('partner-search').oninput=render;
 $('partner-records').onclick=e=>{const b=e.target.closest('[data-edit]');if(b)edit(records.find(r=>r.id===b.dataset.edit))};
 $('partner-form').onsubmit=e=>{e.preventDefault();const markets=$('market-codes').value.toUpperCase().split(',').map(x=>x.trim()).filter(Boolean);if(markets.some(x=>!ISO_COUNTRIES.has(x))){alert('Use comma-separated two-letter ISO country codes.');return}let marketChecks,offerChecks;try{marketChecks=parseMarketChecks($('market-checks').value);offerChecks=parseOfferChecks($('offer-checks').value)}catch(err){alert(err.message);return}const id=$('record-id').value||'p-'+Date.now().toString(36),old=records.find(r=>r.id===id),r={id,name:$('partner-name').value.trim(),network:$('partner-network').value.trim(),status:$('relationship-status').value,placement:$('placement-status').value,market:$('market-status').value,markets:markets.join(', '),marketChecks,offerChecks,nextAction:$('next-action').value.trim(),evidence:$('evidence-ref').value.trim(),checked:$('checked-date').value};if(old)records=records.map(x=>x.id===id?r:x);else records.push(r);if(save())$('partner-editor').hidden=true};
 $('delete-record').onclick=()=>{const id=$('record-id').value;if(id&&confirm('Delete this local partner record?')){records=records.filter(r=>r.id!==id);if(save())$('partner-editor').hidden=true}};
 $('export-data').onclick=()=>{if(storageDataUnavailable){alert('The existing saved data could not be read safely. An empty backup would not recover it. Import a known-good backup instead; the original browser data has not been overwritten.');return}const blob=new Blob([JSON.stringify({format:'cican-partner-workspace',version:1,records},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='cican-partner-workspace-backup.json';a.click();URL.revokeObjectURL(url)};
 $('import-data').onchange=async e=>{const file=e.target.files?.[0];if(!file)return;try{const d=JSON.parse(await file.text());const imported=validateBackup(d);if(confirm('Replace current records with '+imported.length+' imported records?')){records=imported;storageBlocked=false;storageDataUnavailable=false;storageWarning='';save()}}catch(err){alert('Import failed: '+err.message)}e.target.value=''};
 // Pause editing if another tab changes or removes the shared local workspace.
 window.addEventListener('storage',event=>{
  if(event.key!==KEY)return;
  storageBlocked=true;
  storageWarning='Another browser tab changed or removed this partner workspace. Editing is paused in this tab to prevent overwriting the other tab’s changes. Export any unsaved work if needed, then reload this tab to use the latest saved version.';
  render();
 });

 render();
})();