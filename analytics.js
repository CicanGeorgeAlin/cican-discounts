(()=>{
  const config=window.CICAN_ANALYTICS_CONFIG||{};
  const key='cican-analytics-consent';
  const validId=id=>/^G-[A-Z0-9]+$/i.test(id||'');
  let loaded=false;
  function loadAnalytics(){
    if(loaded||!validId(config.measurementId))return;
    loaded=true;window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};
    window.gtag('js',new Date());window.gtag('config',config.measurementId,{anonymize_ip:true,send_page_view:true});
    const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(config.measurementId);document.head.appendChild(s);
  }
  function record(name,params={}){
    const detail={event:name,...params};document.dispatchEvent(new CustomEvent('cican:analytics',{detail}));
    if(localStorage.getItem(key)==='accepted'&&loaded&&window.gtag)window.gtag('event',name,params);
  }
  document.addEventListener('click',e=>{
    const link=e.target.closest('a[data-offer-id]');if(!link)return;
    record('offer_outbound_click',{offer_id:link.dataset.offerId||'unknown',merchant:link.dataset.merchant||'unknown'});
  });
  document.addEventListener('submit',e=>{if(e.target.matches('#search-form'))record('offer_search',{search_term:(document.querySelector('#search-input')?.value||'').trim().slice(0,100)});});
  if(validId(config.measurementId)){
    const choice=localStorage.getItem(key);
    if(choice==='accepted')loadAnalytics();
    if(!choice){
      const panel=document.createElement('aside');panel.className='consent-panel';panel.setAttribute('aria-label','Analytics choice');
      panel.innerHTML='<p><strong>Help improve CICAN Discounts?</strong> Optional analytics can help us understand which pages are useful. No analytics loads unless you choose to allow it. <a href="privacy.html">Privacy details</a>.</p><div><button type="button" data-choice="declined">Decline</button><button type="button" data-choice="accepted">Allow analytics</button></div>';
      panel.addEventListener('click',e=>{const b=e.target.closest('button[data-choice]');if(!b)return;localStorage.setItem(key,b.dataset.choice);panel.remove();if(b.dataset.choice==='accepted')loadAnalytics();});document.body.appendChild(panel);
    }
  }
  window.CICAN_TRACK=record;
})();
