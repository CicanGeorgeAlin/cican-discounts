import fs from 'node:fs';
import assert from 'node:assert/strict';

const excluded=new Set(['destination-page-template.html']);
const pages=fs.readdirSync('.').filter(name=>name.endsWith('.html')&&!excluded.has(name));
assert.ok(pages.length>=20,'Expected the published site page set to be present');
const failures=[];
for(const page of pages){
  const html=fs.readFileSync(page,'utf8');
  const checks=[
    ['English document language',/<html[^>]*\blang="en"/i.test(html)],
    ['responsive viewport',/<meta\s+name="viewport"[^>]*width=device-width/i.test(html)],
    ['non-empty page title',/<title\b[^>]*>\s*[^<\s][\s\S]*?<\/title>/i.test(html)],
    ['main content landmark',/<main\b/i.test(html)]
  ];
  for(const [name,ok] of checks) if(!ok) failures.push(page+': '+name);
  for(const match of html.matchAll(/<img\b([^>]*)>/gi)){
    if(!/\balt\s*=/.test(match[1])) failures.push(page+': image missing alt attribute');
  }
  for(const match of html.matchAll(/<(input|select|textarea)\b([^>]*)>/gi)){
    const attrs=match[2];
    if(/type=["']hidden["']/i.test(attrs)) continue;
    const id=(attrs.match(/\bid=["']([^"']+)/i)||[])[1];
    const aria=/\baria-label=["'][^"']+["']/i.test(attrs);
    const labelled=id && (html.includes('for="'+id+'"') || html.includes("for='"+id+"'"));
    const before=html.slice(0,match.index);
    const lastLabel=before.lastIndexOf('<label');
    const lastClose=before.lastIndexOf('</label>');
    const wrapped=lastLabel>lastClose && html.indexOf('</label>',match.index)>match.index;
    if(!aria&&!labelled&&!wrapped) failures.push(page+': '+match[1]+' control lacks explicit label');
  }
}
for(const page of pages) console.log('CHECK '+page);
if(failures.length){console.error(failures.join('\n'));process.exit(1);}
console.log('PASS: '+pages.length+' published HTML pages passed document, viewport, title, main landmark, image-alt and form-label checks.');
console.log('Note: automated checks do not replace manual keyboard, screen-reader, contrast or device testing.');
