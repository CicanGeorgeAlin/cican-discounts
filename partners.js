(()=>{
 const data=[
  {name:'Elah Ring',network:'Awin',markets:['US'],status:'Joined',detail:'Affiliate programme joined by CICAN Discounts. The supplied programme page lists the United States only.',note:'Programme terms restrict unauthorised codes and misleading or medical claims.'},
  {name:'SlayGo Hair',network:'Awin',markets:['US'],status:'Joined',detail:'Affiliate programme joined by CICAN Discounts. The supplied programme page lists the United States only.',note:'Commission rate and cookie duration have not yet been confirmed from the supplied programme information.'}
 ];
 const pending=[{name:'Viator',network:'Direct',status:'Joined',detail:'Viator partner dashboard access and “Get Affiliate Link” control are visible; a Shop creation form is available but completion is not evidenced. Coupon/deals placement permission and eligible markets still need verification.',note:'No verified customer discount or live offer is currently listed.'},{name:'Omio',network:'Direct',status:'Joined',detail:'Welcome email confirms affiliate onboarding. Website approval, permitted placements and eligible markets still need verification.',note:'An affiliate link is not itself a customer discount.'},{name:'Trip.com',network:'Direct',status:'Joined',detail:'Welcome email says affiliate platform access and tools are available. Confirm site approval and live account terms before promotion.',note:'Keep private Alliance ID and tracking URLs out of public pages.'},{name:'World Businesses for Sale',network:'Awin',status:'Joined',detail:'CICAN has joined this affiliate programme, but the eligible publisher countries have not yet been confirmed in the available evidence.',note:'Commission calculation, eligible countries, bonus thresholds and permission for code AWN10 still need clarification.'}];
 const select=document.querySelector('#partner-market'),grid=document.querySelector('#partner-grid'),empty=document.querySelector('#partner-empty'),note=document.querySelector('#partner-note'),pendingGrid=document.querySelector('#partner-pending-grid');
 if(!select||!grid||!empty||!note)return;
 function render(){
  const market=select.value;
  const matches=market==='UNKNOWN'?[]:data.filter(p=>p.markets.includes(market));
  note.textContent=market==='US'?'Showing programmes whose recorded publisher market explicitly includes the United States.':'No additional country has confirmed publisher eligibility in the published evidence.';
  grid.innerHTML=matches.map(p=>'<article class="partner-card"><div class="partner-top"><span class="tag">'+p.network+'</span><span class="partner-status">'+p.status+'</span></div><h3>'+p.name+'</h3><p>'+p.detail+'</p><p class="partner-market">Recorded publisher market: United States (US)</p><p class="partner-note">'+p.note+'</p><small>Programme relationship only · No customer discount implied</small></article>').join('');
  empty.hidden=matches.length>0;
  if(pendingGrid)pendingGrid.innerHTML=market==='UNKNOWN'?pending.map(p=>'<article class="partner-card"><div class="partner-top"><span class="tag">'+p.network+'</span><span class="partner-status">'+p.status+'</span></div><h3>'+p.name+'</h3><p>'+p.detail+'</p><p class="partner-note">'+p.note+'</p><small>Joined programme · Market not confirmed · No customer discount implied</small></article>').join(''):'';
 }
 select.addEventListener('change',render);render();
})();