(()=>{
 const partners=[
  {id:'viator',name:'Viator',category:'Tours & experiences',status:'review',summary:'Affiliate account access and a Dublin product link have been tested by the founder. Website placement and promotion permissions still need confirmation.',markets:[]},
  {id:'tripcom',name:'Trip.com',category:'Hotels, flights & travel',status:'review',summary:'Affiliate platform access is available. The first generated link and CICAN website placement approval still need verification.',markets:[]},
  {id:'omio',name:'Omio',category:'Trains, buses & flights',status:'blocked',summary:'Tracking setup is waiting for Omio support to clarify the required Impact Partner ID and Alliance ID relationship.',markets:[]}
 ];
 const root=document.querySelector('#travel-partners');
 if(!root)return;
 const allowed=new Set(['approved']);
 root.innerHTML=partners.map(p=>{
  const ready=allowed.has(p.status)&&Array.isArray(p.markets)&&p.markets.length>0&&typeof p.url==='string'&&/^https:\/\//i.test(p.url);
  const label=p.status==='blocked'?'Integration blocked':'Partner review';
  return '<article class="travel-card"><span>'+p.category+'</span><h2>'+p.name+'</h2><p>'+p.summary+'</p><p class="travel-status">'+label+' · No public booking link enabled</p>'+(ready?'<a class="text-link" href="'+p.url.replace(/["<>]/g,'')+'" rel="sponsored nofollow noopener" target="_blank">Visit partner ↗</a>':'<small>Links remain disabled until site placement, market eligibility and tracking are verified.</small>')+'</article>';
 }).join('');
})();
