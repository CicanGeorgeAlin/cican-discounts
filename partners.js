(()=>{
 const data=[
  {name:'Elah Ring',network:'Awin',markets:['US'],status:'Joined',detail:'Affiliate programme joined by CICAN Discounts. The supplied programme page lists the United States only.',note:'Programme terms restrict unauthorised codes and misleading or medical claims.'},
  {name:'SlayGo Hair',network:'Awin',markets:['US'],status:'Joined',detail:'Affiliate programme joined by CICAN Discounts. The supplied programme page lists the United States only.',note:'Commission rate and cookie duration have not yet been confirmed from the supplied programme information.'}
 ];
 const select=document.querySelector('#partner-market'),grid=document.querySelector('#partner-grid'),empty=document.querySelector('#partner-empty'),note=document.querySelector('#partner-note');
 if(!select||!grid||!empty||!note)return;
 function render(){
  const market=select.value;
  const matches=data.filter(p=>market==='OTHER'?!p.markets.includes('US'):p.markets.includes(market));
  note.textContent=market==='US'?'Showing programmes whose recorded publisher market includes the United States.':'No other country is currently confirmed in the programme records.';
  grid.innerHTML=matches.map(p=>'<article class="partner-card"><div class="partner-top"><span class="tag">'+p.network+'</span><span class="partner-status">'+p.status+'</span></div><h3>'+p.name+'</h3><p>'+p.detail+'</p><p class="partner-market">Recorded publisher market: United States (US)</p><p class="partner-note">'+p.note+'</p><small>Programme relationship only · No customer discount implied</small></article>').join('');
  empty.hidden=matches.length>0;
 }
 select.addEventListener('change',render);render();
})();