(()=>{
  const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const messages=[
    {title:'Tiny adventure break? ✈️',body:'Fancy a change of scene? Explore travel ideas while you hunt for your next good find.',href:'travel.html',label:'Explore travel'},
    {title:'A clever shopper checks the total. 🧮',body:'Delivery and minimum spend can change the real saving. Try the quick savings calculator.',href:'savings-calculator.html',label:'Try the calculator'},
    {title:'Curiosity looks good on you. ✨',body:'Want to know how we decide what deserves a place here? Take a peek behind the scenes.',href:'verification.html',label:'See our standards'}
  ];
  let shown=false,activeAt=Date.now();
  const touch=()=>{activeAt=Date.now()};
  ['pointerdown','keydown','scroll'].forEach(e=>window.addEventListener(e,touch,{passive:true}));
  function show(){
    if(shown||document.hidden||Date.now()-activeAt>45000)return;
    shown=true;
    const item=messages[Math.floor(Math.random()*messages.length)];
    const box=document.createElement('aside');box.className='discovery-nudge';box.setAttribute('role','region');box.setAttribute('aria-label','A little discovery suggestion');
    box.innerHTML='<button class="nudge-close" type="button" aria-label="Dismiss suggestion">×</button><span class="nudge-kicker">A LITTLE SIDE QUEST</span><h2></h2><p></p><a></a>';
    box.querySelector('h2').textContent=item.title;box.querySelector('p').textContent=item.body;
    const link=box.querySelector('a');link.href=item.href;link.textContent=item.label+' ↗';
    box.querySelector('button').addEventListener('click',()=>box.remove());document.body.append(box);
    if(!reduce){box.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:260,easing:'ease-out'});}
    window.setTimeout(()=>{if(box.isConnected)box.classList.add('nudge-away')},14000);
    window.setTimeout(()=>box.remove(),15000);
  }
  window.setTimeout(show,90000);
})();
