// Make a private, prefilled copy of the local builder. No automatic sending.
import {readFileSync,writeFileSync} from 'node:fs';
const [input,output]=process.argv.slice(2);
if(!input||!output?.endsWith('.html'))throw Error('Use node scripts/prepare-brief.mjs known.json brief.html');
const known=JSON.parse(readFileSync(input,'utf8'));
const allowed=['job','target','purpose','audience','outputs','profile','reference','requirements','keep','scope','communicationApproach','storyFocus','instructions','version'];
for(const [k,v] of Object.entries(known)){
 if(!allowed.includes(k)||(k==='outputs'?(!Array.isArray(v)||!v.every(x=>typeof x==='string')):typeof v!=='string'))throw Error('Invalid input '+k);
}
const modes=JSON.parse(readFileSync(new URL('../references/communication.json',import.meta.url))).choices;
if(known.communicationApproach&&!modes.some(x=>x.id===known.communicationApproach))throw Error('Unknown communication approach');
const source=readFileSync(new URL('../assets/Design-Brief.html',import.meta.url),'utf8');
const data=JSON.stringify(known).replaceAll('<','\\u003c').replaceAll('>','\\u003e').replaceAll('&','\\u0026');
const marker='const initialAnswers={};';
if(!source.includes(marker))throw Error('Template marker missing');
writeFileSync(output,source.replace(marker,()=> 'const initialAnswers='+data+';'),{flag:'wx',mode:0o600});
