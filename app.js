(()=>{
  const offers=Array.isArray(window.CICAN_OFFERS)?window.CICAN_OFFERS:[];
  const grid=document.querySelector('#offer-grid'),empty=document.querySelector('#empty-note'),count=document.querySelector('#offer-count'),input=document.querySelector('#search-input'),marketSelect=document.querySelector('#market-select'),marketNote=document.querySelector('#market-note');
  if(!grid||!empty||!count||!input||!marketSelect)return;
  let category='all';
  const countryCodes=["AD","AE","AF","AG","AI","AL","AM","AO","AQ","AR","AS","AT","AU","AW","AX","AZ","BA","BB","BD","BE","BF","BG","BH","BI","BJ","BL","BM","BN","BO","BQ","BR","BS","BT","BV","BW","BY","BZ","CA","CC","CD","CF","CG","CH","CI","CK","CL","CM","CN","CO","CR","CU","CV","CW","CX","CY","CZ","DE","DJ","DK","DM","DO","DZ","EC","EE","EG","EH","ER","ES","ET","FI","FJ","FK","FM","FO","FR","GA","GB","GD","GE","GF","GG","GH","GI","GL","GM","GN","GP","GQ","GR","GS","GT","GU","GW","GY","HK","HM","HN","HR","HT","HU","ID","IL","IM","IN","IO","IQ","IR","IS","IT","JE","JM","JO","JP","KE","KG","KH","KI","KM","KN","KP","KR","KW","KY","KZ","LA","LB","LC","LI","LK","LR","LS","LT","LU","LV","LY","MA","MC","MD","ME","MF","MG","MH","MK","ML","MM","MN","MO","MP","MQ","MR","MS","MT","MU","MV","MW","MX","MY","MZ","NA","NC","NE","NF","NG","NI","NL","NO","NP","NR","NU","NZ","OM","PA","PE","PF","PG","PH","PK","PL","PM","PN","PR","PS","PT","PW","PY","QA","RE","RO","RS","RU","RW","SA","SB","SC","SD","SE","SG","SH","SI","SJ","SK","SL","SM","SN","SO","SR","SS","ST","SV","SX","SY","SZ","TC","TD","TF","TG","TH","TJ","TK","TL","TM","TN","TO","TR","TT","TV","TW","TZ","UA","UG","UM","US","UY","UZ","VA","VC","VE","VG","VI","VN","VU","WF","WS","YE","YT","ZA","ZM","ZW"];
  const displayNames=new Intl.DisplayNames(['en'],{type:'region'});
  const countries=countryCodes.map(code=>({code,name:displayNames.of(code)})).filter(c=>c.name&&c.name!==c.code).sort((a,b)=>a.name.localeCompare(b.name));
  countries.forEach(({code,name})=>{const option=document.createElement('option');option.value=code;option.textContent=name;marketSelect.append(option)});
  marketSelect.value='IE';
  const names=Object.fromEntries(countries.map(c=>[c.code,c.name]));
  const today=new Date();today.setHours(0,0,0,0);
  const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const isCurrent=o=>o.status==='verified'&&(!o.expires||new Date(o.expires+'T23:59:59')>=today);
  function render(){
    const market=marketSelect.value,q=input.value.trim().toLocaleLowerCase();
    const eligible=offers.filter(o=>isCurrent(o)&&Array.isArray(o.markets)&&o.markets.includes(market));
    const found=eligible.filter(o=>(category==='all'||o.category===category)&&[
      o.merchant,o.title,o.description,o.category,o.region,o.conditions,o.code,o.id
    ].filter(Boolean).join(' ').toLocaleLowerCase().includes(q));
    grid.innerHTML=found.map(o=>{
      let u='#';try{const x=new URL(o.url);if(x.protocol==='https:')u=esc(x.href)}catch{}
      return '<article class="offer"><span class="tag">'+esc(o.category)+' · '+esc(o.region)+'</span><h3>'+esc(o.merchant)+'</h3><p>'+esc(o.title)+' — '+esc(o.description)+'</p><div class="meta">'+(o.expires?'Expiry: '+esc(o.expires):'Check merchant terms')+(o.code?' · Code: '+esc(o.code):'')+(o.conditions?' · '+esc(o.conditions):'')+(o.checkedAt?' · Checked: '+esc(o.checkedAt):'')+'</div>'+(o.sourceUrl?'<p class="offer-source"><a href="'+esc(o.sourceUrl)+'" target="_blank" rel="noopener noreferrer">Promotion source ↗</a></p>':'')+(o.affiliate?'<p class="affiliate-label">Affiliate link — CICAN Discounts may earn a commission.</p>':'')+'<a data-offer-id="'+esc(o.id)+'" data-merchant="'+esc(o.merchant)+'" href="'+u+'" target="_blank" rel="sponsored nofollow noopener">View merchant offer ↗</a></article>';
    }).join('');
    const marketName=names[market]||market;
    count.textContent=q||category!=='all'?found.length+' matching verified '+(found.length===1?'offer':'offers')+' · '+eligible.length+' available in '+marketName:eligible.length+' verified '+(eligible.length===1?'offer':'offers')+' for '+marketName;
    marketNote.textContent='Showing authorised, current offers verified for '+marketName+'. Final prices, availability and checkout terms are confirmed by the merchant.';
    empty.hidden=found.length>0;
    const title=empty.querySelector('h3'),copy=empty.querySelector('p'),link=empty.querySelector('a');
    if(title&&copy){
      if(!eligible.length){
        title.textContent='No verified offers for '+marketName+' yet.';
        copy.textContent='Our catalogue has no approved, current promotions for this country yet. That is different from a search miss — we will not fill the shelf with unverified codes.';
      }else if(!found.length){
        title.textContent=q?'No matches for “'+input.value.trim()+'”.':'No offers in this category yet.';
        copy.textContent=q?'Try a merchant name, product, category or voucher code. You can also clear the search or switch category.':'Try All offers or another category. We only show current offers approved for '+marketName+'.';
      }else{
        title.textContent='The treasure chest is being stocked. 🧰';
        copy.textContent='No dusty, made-up coupon codes here. We check real merchant offers before they make it onto the shelf.';
      }
    }
    if(link){link.href='travel.html';link.textContent=q?'Explore travel and discovery guides ↗':'See what we verify before publishing ↗';}
  }
  document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{category=b.dataset.category;document.querySelectorAll('.filters button').forEach(x=>x.classList.toggle('active',x===b));render()}));
  const form=document.querySelector('#search-form');
  if(form)form.addEventListener('submit',e=>{e.preventDefault();render();grid.setAttribute('tabindex','-1');grid.focus({preventScroll:true});grid.scrollIntoView?.({behavior:'smooth',block:'start'});});
  input.addEventListener('input',render);marketSelect.addEventListener('change',render);render();
})();