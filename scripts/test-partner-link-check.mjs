import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source=readFileSync('partner-link-check.js','utf8');
function harness(){
 const handlers={};const elements={
  '#link-check-form':{addEventListener:(n,fn)=>handlers.form=fn},
  '#partner':{value:'tripcom'},
  '#partner-url':{value:'',focus(){this.focused=true}},
  '#link-result':{textContent:''},
  '#open-link':{disabled:true,addEventListener:(n,fn)=>handlers.open=fn},
  '#clear-link':{addEventListener:(n,fn)=>handlers.clear=fn}
 };
 const opened=[];const document={querySelector:s=>elements[s]??null};
 vm.runInNewContext(source,{document,URL,window:{open:(...args)=>opened.push(args)}});
 return {elements,handlers,opened};
}
function submit(h,url,partner='tripcom'){
 h.elements['#partner'].value=partner;h.elements['#partner-url'].value=url;
 h.handlers.form({preventDefault(){}});
}
{
 const h=harness();submit(h,'https://www.trip.com/?allianceid=PRIVATE','tripcom');
 assert.equal(h.elements['#open-link'].disabled,false);
 assert.match(h.elements['#link-result'].textContent,/not verified/);
 h.handlers.open();assert.equal(h.opened.length,1);
}
for(const [url,partner] of [
 ['http://trip.com','tripcom'],
 ['https://trip.com.evil.example','tripcom'],
 ['https://eviltrip.com','tripcom'],
 ['https://user:pass@trip.com','tripcom'],
 ['not a url','tripcom'],
 ['https://trip.com','omio'],
 ['https://viator.com','tripcom']
]){
 const h=harness();submit(h,url,partner);
 assert.equal(h.elements['#open-link'].disabled,true, 'must block '+url+' for '+partner);
 assert.equal(h.opened.length,0);
}
{
 const h=harness();submit(h,'https://omio.com/deeplink','omio');
 assert.equal(h.elements['#open-link'].disabled,false);
 h.handlers.clear();
 assert.equal(h.elements['#open-link'].disabled,true);
 assert.equal(h.elements['#partner-url'].value,'');
 assert.match(h.elements['#link-result'].textContent,/cleared/);
}
console.log('Partner link checker tests passed');
