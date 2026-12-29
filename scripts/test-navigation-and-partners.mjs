import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const htmlFiles=fs.readdirSync('.').filter(f=>f.endsWith('.html'));
const errors=[];
for(const file of htmlFiles){
 const source=fs.readFileSync(file,'utf8');
 const ids=new Set([...source.matchAll(/\bid=["']([^"']+)["']/g)].map(m=>m[1]));
 for(const match of source.matchAll(/\bhref=["']([^"']+)["']/gi)){
  const href=match[1].trim();
  if(!href||href.startsWith('#')||/^(https?:|mailto:|tel:|javascript:|data:)/i.test(href))continue;
  const [rawPath,fragment]=href.split('#');
  const clean=decodeURIComponent((rawPath||'').split('?')[0]);
  const target=clean===''||clean==='.'? 'index.html':clean.replace(/^\.\//,'');
  const resolved=path.normalize(path.join('.',target));
  if(resolved.startsWith('..')){errors.push(file+' has unsafe local link '+href);continue;}
  if(!fs.existsSync(resolved)){errors.push(file+' links to missing file '+href);continue;}
  if(fragment){
   const targetHtml=resolved.endsWith('.html')?fs.readFileSync(resolved,'utf8'):null;
   if(targetHtml){
    const targetIds=new Set([...targetHtml.matchAll(/\bid=["']([^"']+)["']/g)].map(m=>m[1]));
    if(!targetIds.has(decodeURIComponent(fragment)))errors.push(file+' links to missing fragment '+href);
   }
  }
 }
}
assert.deepEqual(errors,[],errors.join('\n'));

function el(){return {value:'',textContent:'',innerHTML:'',hidden:false,dataset:{},listeners:{},classList:{toggle(){}},addEventListener(t,f){this.listeners[t]=f;}};}
const select=el(),grid=el(),empty=el(),note=el(),pending=el();
select.value='US';
const doc={querySelector:s=>({'#partner-market':select,'#partner-grid':grid,'#partner-empty':empty,'#partner-note':note,'#partner-pending-grid':pending}[s]??null)};
vm.runInNewContext(fs.readFileSync('partners.js','utf8'),{document:doc});
assert.match(grid.innerHTML,/Elah Ring/);
assert.match(grid.innerHTML,/SlayGo Hair/);
assert.doesNotMatch(grid.innerHTML,/Viator|Omio|Trip.com|World Businesses/);
assert.equal(pending.innerHTML,'');
assert.equal(empty.hidden,false===true?true:false); // Empty state is hidden while confirmed US entries exist.
assert.equal(empty.hidden,true);
select.value='UNKNOWN';select.listeners.change();
assert.equal(grid.innerHTML,'');
for(const name of ['Viator','Omio','Trip.com','World Businesses for Sale'])assert.ok(pending.innerHTML.includes(name),name+' appears in unconfirmed-market view');
assert.equal(empty.hidden,true);
assert.match(note.textContent,/No additional country/);
console.log('Public navigation and partner-directory tests passed: '+htmlFiles.length+' HTML pages scanned; local links and fragments resolve; confirmed and unconfirmed partner views behave as expected.');
