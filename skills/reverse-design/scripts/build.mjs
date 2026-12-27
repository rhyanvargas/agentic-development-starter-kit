// Node 18+. Compile the DTCG subset used by this profile. No dependencies.
import {readFileSync,writeFileSync} from 'node:fs';
const args=process.argv.slice(2).filter(a=>a!=='--check');const src=args[0]||new URL('../references/cream-paper-with-ink-illustrations/cream-paper-with-ink-illustrations.tokens.json',import.meta.url);
const data=JSON.parse(readFileSync(src,'utf8')), tokens=new Map(), names=new Set(), lines=[];
function check(ok,msg){if(!ok)throw Error(msg)}
function walk(obj,p=[],type){
  type=obj.$type??type;
  if('$value'in obj){check(type&&p.length,'Missing type or path');tokens.set(p.join('.'),[type,obj.$value]);return}
  for(const [k,v] of Object.entries(obj))if(!k.startsWith('$')){
    check(!/[{}.]/.test(k)&&typeof v==='object'&&v!==null,'Bad key or group '+k);walk(v,[...p,k],type)
  }
}
walk(data);
const ref=v=>typeof v==='string'&&/^\{[^{}]+\}$/.test(v)?v.slice(1,-1):null;
function resolve(k,type,stack=[]){
  check(tokens.has(k),'Missing '+k);check(!stack.includes(k),'Cycle at '+k);
  const [t,v]=tokens.get(k);check(type===t,'Type mismatch '+k);
  return ref(v)?resolve(ref(v),t,[...stack,k]):v
}
const css=k=>'--kf-'+k.replaceAll('.','-');
const fields={typography:{fontFamily:'fontFamily',fontSize:'dimension',fontWeight:'fontWeight',lineHeight:'number',letterSpacing:'dimension'},shadow:{offsetX:'dimension',offsetY:'dimension',blur:'dimension',spread:'dimension',color:'color'}};
function format(t,v){
  if(ref(v)){resolve(ref(v),t);return 'var('+css(ref(v))+')'}
  if(t==='color'){
    const {components:c,alpha:a=1,colorSpace:s}=v;
    check(s==='srgb'&&c.length===3&&[...c,a].every(x=>Number.isFinite(x)&&x>=0&&x<=1),'Invalid sRGB');
    const h='#'+[...c,...(a===1?[]:[a])].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('').toUpperCase();
    check(!v.hex||v.hex.toUpperCase()===h.slice(0,7),'Hex mismatch');return h
  }
  if(t==='dimension'||t==='duration'){
    check((t==='dimension'?['px','rem']:['s','ms']).includes(v.unit)&&Number.isFinite(v.value),'Invalid units');return v.value+v.unit
  }
  if(t==='cubicBezier'){check(v.length===4&&v.every(Number.isFinite)&&[v[0],v[2]].every(x=>x>=0&&x<=1),'Invalid curve');return 'cubic-bezier('+v.join(', ')+')'}
  if(t==='fontFamily')return [v].flat().map(f=>/^[a-zA-Z-]+$/.test(f)?f:JSON.stringify(f)).join(', ');
  if(t==='shadow')return Object.entries(fields.shadow).map(([k,s])=>format(s,v[k])).join(' ');
  if(t==='fontWeight'||t==='number'){check(Number.isFinite(v)&&(t!=='fontWeight'||v>=1&&v<=1000),'Invalid number');return String(v)}
  throw Error('Unsupported type '+t)
}
function emit(k,value){const name=css(k);check(!names.has(name),'Name collision '+name);names.add(name);lines.push('  '+name+': '+value+';')}
for(const [k,[t,v]] of tokens){
  const raw=resolve(k,t);
  if(t==='typography')for(const [field,kind] of Object.entries(fields.typography))emit(k+'.'+field.replace(/[A-Z]/g,x=>'-'+x.toLowerCase()),format(kind,raw[field]));
  else emit(k,format(t,v))
}
const out='/* Generated. Load before recipes.css. */\n:root {\n'+lines.join('\n')+'\n}\n';
const target=args[1]||new URL('../references/cream-paper-with-ink-illustrations/tokens.css',import.meta.url);
if(process.argv.includes('--check')){check(readFileSync(target,'utf8')===out,'CSS drift')}else writeFileSync(target,out);
console.log(tokens.size+' tokens, '+names.size+' CSS properties. References and supported values checked.')
