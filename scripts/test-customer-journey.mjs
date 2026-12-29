import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

function element(){
  return {
    value:'',textContent:'',innerHTML:'',hidden:false,dataset:{},listeners:{},children:[],
    classList:{toggle(){}},
    addEventListener(type,fn){this.listeners[type]=fn;},
    append(child){this.children.push(child);},
    focus(){this.focused=true;},
    setAttribute(name,value){this[name]=value;},
    scrollIntoView(){this.scrolled=true},
    querySelector(selector){return this.childrenBySelector?.[selector]??null;}
  };
}
const els=Object.fromEntries(['#offer-grid','#empty-note','#offer-count','#search-input','#market-select','#market-note','#year','#search-form'].map(s=>[s,element()]));
const heading=element(),copy=element();
els['#empty-note'].childrenBySelector={'h3':heading,'p':copy};
const submit=element();
els['#search-form']=submit;
const buttons=['all','travel','beauty'].map(category=>{const b=element();b.dataset.category=category;return b;});
const document={
 querySelector:s=>els[s]??null,
 querySelectorAll:s=>s==='.filters button'?buttons:[],
 createElement:()=>element()
};
const offers=[
 {id:'ie1',merchant:'CICAN Demo Ireland',category:'travel',title:'Ireland test offer',description:'Verified sample',code:'CICAN20',region:'Ireland',markets:['IE'],url:'https://example.com/ie',status:'verified',expires:'2099-12-31',sourceUrl:'https://example.com/source',checkedAt:'2026-12-29'},
 {id:'us1',merchant:'CICAN Demo US',category:'beauty',title:'US test offer',description:'Verified sample',region:'United States',markets:['US'],url:'https://example.com/us',status:'verified',expires:'2099-12-31'},
 {id:'draft',merchant:'Unapproved',category:'travel',title:'Draft offer',description:'Must stay hidden',region:'Ireland',markets:['IE'],url:'https://example.com/draft',status:'draft',expires:'2099-12-31'},
 {id:'unsafe',merchant:'Unsafe URL',category:'travel',title:'Unsafe URL offer',description:'Must not link',region:'Ireland',markets:['IE'],url:'javascript:alert(1)',status:'verified',expires:'2099-12-31'}
];
const context={window:{CICAN_OFFERS:offers},document,Intl,Date,URL,console};
vm.runInNewContext(fs.readFileSync('app.js','utf8'),context);
assert.equal(els['#market-select'].value,'IE','Ireland is the default market');
assert.match(els['#offer-grid'].innerHTML,/CICAN Demo Ireland/,'eligible Irish verified offer is displayed');
assert.match(els['#offer-count'].textContent,/2 verified offers for IE/,'initial count describes verified offers in selected market');
assert.doesNotMatch(els['#offer-grid'].innerHTML,/Unapproved|CICAN Demo US/,'draft and other-country offers are hidden');
assert.match(els['#offer-grid'].innerHTML,/href="#"/,'unsafe URL is not used as a destination');
els['#market-select'].value='US';els['#market-select'].listeners.change();
assert.match(els['#offer-grid'].innerHTML,/CICAN Demo US/,'changing market displays only US offer');
assert.doesNotMatch(els['#offer-grid'].innerHTML,/CICAN Demo Ireland/,'Irish offer hidden in US market');
els['#market-select'].value='IE';els['#market-select'].listeners.change();
els['#search-input'].value='CICAN20';els['#search-input'].listeners.input();
assert.match(els['#offer-grid'].innerHTML,/CICAN Demo Ireland/,'search matches voucher code');
assert.match(els['#offer-count'].textContent,/1 matching verified offer/,'count updates to matching result count');
els['#search-input'].value='not-a-match';els['#search-input'].listeners.input();
assert.equal(els['#empty-note'].hidden,false,'no-result state is shown');
assert.match(heading.textContent,/No matches for/,'search empty state explains no match');
assert.match(copy.textContent,/Try a merchant name/,'no-match state gives useful search guidance');
els['#search-input'].value='';els['#market-select'].value='IE';els['#market-select'].listeners.change();
buttons.find(b=>b.dataset.category==='travel').listeners.click();
assert.match(els['#offer-grid'].innerHTML,/CICAN Demo Ireland/,'category filter returns eligible travel offer');
assert.doesNotMatch(els['#offer-grid'].innerHTML,/CICAN Demo US/,'category filter still respects market');
els['#market-select'].value='CA';els['#market-select'].listeners.change();
assert.match(heading.textContent,/No verified offers for Canada yet/,'empty market is distinguished from a no-match search');
console.log('Customer journey tests passed: Ireland default, verified status, country isolation, unsafe URL rejection, search empty state and category filtering.');
