import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const rubric=JSON.parse(readFileSync(new URL('../references/rubric.json',import.meta.url),'utf8'));
const methods=JSON.parse(readFileSync(new URL('../references/communication.json',import.meta.url)));
export function grade(record){
 const approach=record.communicationApproach;
 if(!methods.choices.some(c=>c.id===approach&&c.id!=='delegate'))throw Error('Supply a resolved communicationApproach from the approved brief');
 const needsStory=approach==='visual_storytelling';
 if(!needsStory&&record.storyChecks!==undefined)throw Error('Story evidence must match the visual_storytelling approach');
 for(const key of ['artifact','revision','profile','reviewer'])
  if(typeof record[key]!=='string'||!record[key].trim())throw Error('Missing '+key);
 if(!Array.isArray(record.blockers)||record.blockers.some(x=>typeof x!=='string'||!x.trim()))throw Error('List blockers explicitly');
 const ids=rubric.categories.flatMap(c=>c.checks.map(x=>x.id));
 if(!record.checks||Object.keys(record.checks).some(k=>!ids.includes(k)))throw Error('Unknown or missing checks');
 let total=0;const breakdown={},failures=[],critical=[],unverified=[];
 for(const group of rubric.categories){
  let score=0;
  for(const {id,critical:gate} of group.checks){
   const row=record.checks[id];
   if(!row||!['pass','fail','unverified'].includes(row.status))throw Error('Missing or invalid '+id);
   if(typeof row.evidence!=='string'||!row.evidence.trim())throw Error('Add evidence or reason for '+id);
   if(row.status==='pass')score+=rubric.pointsPerCheck;
   else if(row.status==='unverified')unverified.push(id);
   else {failures.push(id);if(gate)critical.push(id)}
  }
  total+=score;breakdown[group.name]=score;
 }
 if(needsStory){
  const extra=record.storyChecks??{};
  if(Object.keys(extra).some(id=>!methods.storyChecks.some(x=>x.id===id)))throw Error('Unexpected story check');
  for(const {id} of methods.storyChecks){
   const row=extra[id];
   if(!row){unverified.push(id);continue}
   if(!['pass','fail','unverified'].includes(row.status)||typeof row.evidence!=='string'||!row.evidence.trim())throw Error('Incomplete story evidence '+id);
   if(row.status==='unverified')unverified.push(id);
   if(row.status==='fail'){critical.push(id);failures.push(id)}
  }
 }
 const floor=Object.values(breakdown).some(v=>v<rubric.minimumPerCategory);
 const verdict=record.blockers.length||critical.length?'BLOCKED':unverified.length?'UNVERIFIED':floor||total<rubric.minimumTotal?'REVISE':'PASS';
 return {communicationApproach:approach,artifact:record.artifact,revision:record.revision,profile:record.profile,reviewer:record.reviewer,verdict,total,breakdown,failures,critical,unverified,blockers:record.blockers};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{
  if(!process.argv[2])throw Error('Supply a completed review JSON path');
  const result=grade(JSON.parse(readFileSync(process.argv[2],'utf8')));
  console.log(JSON.stringify(result,null,2));if(result.verdict!=='PASS')process.exitCode=1;
 }catch(err){console.error(err.message);process.exitCode=2}
}
