(()=>{
  const offers=Array.isArray(window.CICAN_OFFERS)?window.CICAN_OFFERS:[];
  const grid=document.querySelector('#offer-grid'),empty=document.querySelector('#empty-note'),count=document.querySelector('#offer-count'),input=document.querySelector('#search-input'),marketSelect=document.querySelector('#market-select'),marketNote=document.querySelector('#market-note');
  if(!grid||!empty||!count||!input||!marketSelect)return;
  let category='all';
  const currencies={US:'USD',IE:'EUR',GB:'GBP',CA:'CAD',AU:'AUD',DE:'EUR',FR:'EUR',NL:'EUR',ES:'EUR',IT:'EUR'};
  const names={US:'United States',IE:'Ireland',GB:'United Kingdom',CA:'Canada',AU:'Australia',DE:'Germany',FR:'France',NL:'Netherlands',ES:'Spain',IT:'Italy'};
  const today=new Date();today.setHours(0,0,0,0);
  document.querySelector('#year').textContent=new Date().getFullYear();
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const isCurrent=o=>o.status==='verified'&&(!o.expires||new Date(o.expires+'T23:59:59')>=today);
  // A verified offer is visible only when its explicit ISO market list includes the selected market.
  function render(){
    const market=marketSelect.value;
    const q=input.value.trim().toLowerCase();
    const eligible=offers.filter(o=>isCurrent(o)&&Array.isArray(o.markets)&&o.markets.includes(market));
    const found=eligible.filter(o=>(category==='all'||o.category===category)&&[o.merchant,o.title,o.description,o.category,o.region,o.conditions].join(' ').toLowerCase().includes(q));
    grid.innerHTML=found.map(o=>{
      let u='#';try{const x=new URL(o.url);if(x.protocol==='https:')u=esc(x.href)}catch{}
      return '<article class="offer"><span class="tag">'+esc(o.category)+' · '+esc(o.region)+'</span><h3>'+esc(o.merchant)+'</h3><p>'+esc(o.title)+' — '+esc(o.description)+'</p><div class="meta">'+(o.expires?'Expiry: '+esc(o.expires):'Check merchant terms')+(o.code?' · Code: '+esc(o.code):'')+(o.conditions?' · '+esc(o.conditions):'')+(o.checkedAt?' · Checked: '+esc(o.checkedAt):'')+'</div>'+(o.sourceUrl?'<p class="offer-source"><a href="'+esc(o.sourceUrl)+'" target="_blank" rel="noopener noreferrer">Promotion source ↗</a></p>':'')+'<a data-offer-id="'+esc(o.id)+'" data-merchant="'+esc(o.merchant)+'" href="'+u+'" target="_blank" rel="sponsored nofollow noopener">View merchant offer ↗</a></article>';
    }).join('');
    count.textContent=eligible.length+' verified offers for '+names[market];
    marketNote.textContent='Showing offers verified for '+names[market]+'. Prices and checkout currency are set by each merchant; '+currencies[market]+' is the market reference currency.';
    empty.hidden=found.length>0;
    const title=empty.querySelector('h3'),copy=empty.querySelector('p');
    if(title&&copy){title.textContent=eligible.length?'No matching verified offers.':'No verified offers for '+names[market]+' yet.';copy.textContent=eligible.length?'Try another search or category.':'We only show promotions explicitly verified for this market. Choose another market or check back as authorised offers are added.';}
  }
  document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{category=b.dataset.category;document.querySelectorAll('.filters button').forEach(x=>x.classList.toggle('active',x===b));render()}));
  document.querySelector('#search-form').addEventListener('submit',e=>{e.preventDefault();render()});input.addEventListener('input',render);marketSelect.addEventListener('change',render);render();
})();
