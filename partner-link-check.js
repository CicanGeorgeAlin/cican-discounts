(()=>{
 const form=document.querySelector('#link-check-form'),partner=document.querySelector('#partner'),input=document.querySelector('#partner-url'),result=document.querySelector('#link-result'),open=document.querySelector('#open-link'),clear=document.querySelector('#clear-link');
 if(!form||!partner||!input||!result||!open||!clear)return;
 const domains={tripcom:['trip.com','tripcdn.com'],viator:['viator.com','viatorapi.com'],omio:['omio.com']};
 let checkedUrl=null;
 const hostAllowed=(host,roots)=>roots.some(root=>host===root||host.endsWith('.'+root));
 form.addEventListener('submit',e=>{
  e.preventDefault();checkedUrl=null;open.disabled=true;
  let u;try{u=new URL(input.value.trim())}catch{result.textContent='Not a valid URL. Check the link copied from your dashboard.';return}
  if(u.protocol!=='https:'){result.textContent='Blocked: partner links must use HTTPS.';return}
  if(u.username||u.password){result.textContent='Blocked: URLs containing embedded credentials are not accepted.';return}
  if(!hostAllowed(u.hostname.toLowerCase(),domains[partner.value])){result.textContent='Domain not recognised for this selected partner. Check the official link in your dashboard; do not open it from this tool.';return}
  checkedUrl=u.href;result.textContent='Address check passed. Partner domain: '+u.hostname+'. Tracking attribution and publication permission are not verified.';open.disabled=false;
 });
 open.addEventListener('click',()=>{if(checkedUrl)window.open(checkedUrl,'_blank','noopener,noreferrer')});
 clear.addEventListener('click',()=>{checkedUrl=null;input.value='';open.disabled=true;result.textContent='Private link cleared from this page.';input.focus()});
})();
