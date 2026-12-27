// Structural guard. A reviewer must still compare both descriptors with the artwork.
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
export function profileName({surface,detail,sourceNames=[]}){
 const clean=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 if(![surface,detail].every(x=>typeof x==='string'&&/^[A-Z][A-Za-z0-9-]*( [A-Z][A-Za-z0-9-]*){0,3}$/.test(x)))throw Error('Use one to four title-case visual words per field.');
 const name=surface+' with '+detail;
 if(/\b(executive|leadership|marketing|sales|client|premium|beautiful|professional|brief|homepage|presentation|dashboard|deck|report|inc|corp|llc)\b/i.test(name))throw Error('Move the use case or subjective label to the fit field.');
 if(!Array.isArray(sourceNames)||sourceNames.some(x=>clean(x)&&(' '+clean(name)+' ').includes(' '+clean(x)+' ')))throw Error('Source name must stay in attribution.');
 return {name,id:clean(name).replaceAll(' ','-')};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const [surface,detail,...sourceNames]=process.argv.slice(2);
 const output=profileName({surface,detail,sourceNames});
 const cat=JSON.parse(readFileSync(new URL('../references/profiles.json',import.meta.url)));
 if(cat.profiles.some(x=>x.id===output.id))throw Error('Check for an existing profile or distinguish it with another visible trait.');
 console.log(JSON.stringify(output,null,2));
}
