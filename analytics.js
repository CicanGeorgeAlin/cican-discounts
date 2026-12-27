(()=>{
  const config=window.CICAN_ANALYTICS_CONFIG||{};
  const key='cican-analytics-consent';
  const validId=id=>/^G-[A-Z0-9]+$/i.test(id||'');
  let loaded=false;
  function loadAnalytics(){
    if(loaded||!validId(config.measurementId))return;
    loaded=true;window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};
    window.gtag('consent','default',{analytics_storage:'denied'});
    window.gtag('js',new Date());window.gtag('config',config.measurementId,{anonymize_ip:true,send_page_view:false});
    const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(config.measurementId);document.head.appendChild(s);
  }
  function record(name,params={}){
    const detail={event:name,...params};document.dispatchEvent(new CustomEvent('cican:analytics',{detail}));
    if(localStorage.getItem(key)==='accepted'&&loaded&&window.gtag)window.gtag('event',name,params);
  }
  function choose(choice){
    localStorage.setItem(key,choice);
    if(choice==='accepted'){loadAnalytics();if(window.gtag){window.gtag('consent','update',{analytics_storage:'granted'});window.gtag('event','page_view');}}
    else if(loaded&&window.gtag)window.gtag('consent','update',{analytics_storage:'denied'});
  }
  function showPreferences(){
    if(!validId(config.measurementId)){window.alert('Optional analytics are not configured on CICAN Discounts.');return;}
    document.querySelector('.consent-panel')?.remove();
    const panel=document.createElement('aside');panel.className='consent-panel';panel.setAttribute('aria-label','Analytics choice');
    panel.innerHTML='<p><strong>Optional analytics</strong> Help improve CICAN Discounts by sharing basic usage events. Analytics is off unless you allow it. You can change this choice later in Privacy settings. <a href="privacy.html">Privacy details</a>.</p><div><button type="button" data-choice="declined">Decline</button><button type="button" data-choice="accepted">Allow analytics</button></div>';
    panel.addEventListener('click',e=>{const b=e.target.closest('button[data-choice]');if(!b)return;choose(b.dataset.choice);panel.remove();});document.body.appendChild(panel);
  }
  document.addEventListener('click',e=>{
    const link=e.target.closest('a[data-offer-id]');if(!link)return;
    record('offer_outbound_click',{offer_id:link.dataset.offerId||'unknown',merchant:link.dataset.merchant||'unknown'});
  });
  document.addEventListener('submit',e=>{if(e.target.matches('#search-form'))record('offer_search',{search_length:(document.querySelector('#search-input')?.value||'').trim().length});});
  const settings=document.querySelector('#privacy-settings');
  if(settings){if(validId(config.measurementId))settings.addEventListener('click',showPreferences);else settings.hidden=true;}
  if(validId(config.measurementId)){
    const choice=localStorage.getItem(key);
    if(choice==='accepted'){loadAnalytics();if(window.gtag){window.gtag('consent','update',{analytics_storage:'granted'});window.gtag('event','page_view');}}
    else if(!choice)showPreferences();
  }
  window.CICAN_TRACK=record;
})();
