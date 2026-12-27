(()=>{
  const offers=Array.isArray(window.CICAN_OFFERS)?window.CICAN_OFFERS:[];
  const grid=document.querySelector('#offer-grid'),empty=document.querySelector('#empty-note'),count=document.querySelector('#offer-count'),input=document.querySelector('#search-input');
  if(!grid||!empty||!count||!input)return;
  let category='all';
  const today=new Date();today.setHours(0,0,0,0);
  document.querySelector('#year').textContent=new Date().getFullYear();
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const isCurrent=o=>o.status==='verified'&&(!o.expires||new Date(o.expires+'T23:59:59')>=today);
  function render(){
    const q=input.value.trim().toLowerCase();
    const current=offers.filter(isCurrent);
    const found=current.filter(o=>(category==='all'||o.category===category)&&[o.merchant,o.title,o.description,o.category,o.region,o.conditions].join(' ').toLowerCase().includes(q));
    grid.innerHTML=found.map(o=>{
      let u='#';try{const x=new URL(o.url);if(x.protocol==='https:')u=esc(x.href)}catch{}
      return '<article class="offer"><span class="tag">'+esc(o.category)+' · '+esc(o.region)+'</span><h3>'+esc(o.merchant)+'</h3><p>'+esc(o.title)+' — '+esc(o.description)+'</p><div class="meta">'+(o.expires?'Expiry: '+esc(o.expires):'Check merchant terms')+(o.code?' · Code: '+esc(o.code):'')+(o.conditions?' · '+esc(o.conditions):'')+(o.checkedAt?' · Checked: '+esc(o.checkedAt):'')+'</div>'+(o.sourceUrl?'<p class="offer-source"><a href="'+esc(o.sourceUrl)+'" target="_blank" rel="noopener noreferrer">Promotion source ↗</a></p>':'')+'<a data-offer-id="'+esc(o.id)+'" data-merchant="'+esc(o.merchant)+'" href="'+u+'" target="_blank" rel="sponsored nofollow noopener">View merchant offer ↗</a></article>';
    }).join('');
    count.textContent=current.length+' verified offers';
    empty.hidden=found.length>0;
    const title=empty.querySelector('h3'),copy=empty.querySelector('p');
    if(title&&copy){title.textContent=current.length?'No matching verified offers.':'Our first verified offers are on the way.';copy.textContent=current.length?'Try another search or category.':'We publish promotions only after checking their source, permission, conditions and destination. No guessed codes.';}
  }
  document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{category=b.dataset.category;document.querySelectorAll('.filters button').forEach(x=>x.classList.toggle('active',x===b));render()}));
  document.querySelector('#search-form').addEventListener('submit',e=>{e.preventDefault();render()});input.addEventListener('input',render);render();
})();
