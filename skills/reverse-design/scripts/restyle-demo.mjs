// Narrow demonstration. Retain the same labels, edges, coordinates and IDs.
import {readFileSync,writeFileSync} from 'node:fs';
const [id,path]=process.argv.slice(2);
const profiles=JSON.parse(readFileSync(new URL('../references/profiles.json',import.meta.url))).profiles;
const p=profiles.find(x=>x.id===id);
if(!p||!path?.endsWith('.svg'))throw Error('Provide a bundled profile ID and a new .svg path.');
const svg=readFileSync(new URL('../examples/intake-original.svg',import.meta.url),'utf8');
const attrs={...p.preview,radius:p.radius,font:p.font};
for(const [k,v] of Object.entries(attrs))if(!/^[a-zA-Z0-9 #.-]+$/.test(String(v)))throw Error('Invalid value '+k);
const result=svg.replace(/(<style>)[\s\S]*?(<\/style>)/,'$1'+
 'svg{font-family:'+p.font+',Arial,sans-serif} .canvas{fill:'+attrs.canvas+'} .node{fill:'+attrs.surface+';stroke:'+attrs.line+';stroke-width:2;rx:'+attrs.radius+'px} .edge{stroke:'+attrs.text+';stroke-width:3;fill:none} .arrow,text{fill:'+attrs.text+'} .marker{fill:'+attrs.accent+'}.number{fill:'+attrs.onAccent+'}.shade{fill:'+attrs.shadow+';transform:translate('+p.shadowOffset[0]+'px,'+p.shadowOffset[1]+'px)}'+
 '$2');
writeFileSync(path,result,{flag:'wx'});
