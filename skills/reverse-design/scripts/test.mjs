import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {grade} from './grade.mjs';
const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
const json=file=>JSON.parse(read(file));
const template=json('references/review-template.json');
const ids=Object.keys(template.checks);
assert.equal(ids.length,20);
function test(changes,expected,points,blockers=[]){
 const record={...template,communicationApproach:'preserve',artifact:'Synthetic test',revision:'1',profile:'test',reviewer:'test harness',blockers,
 checks:Object.fromEntries(ids.map(id=>[id,{status:changes[id]??'pass',evidence:'Synthetic fixture '+id}]))};
 const decision=grade(record);
 assert.equal(decision.total,points);assert.equal(decision.verdict,expected);
}
test({},'PASS',100);
test({B1:'fail'},'BLOCKED',95);
test({D4:'unverified'},'UNVERIFIED',95);
test({C1:'fail',C3:'fail'},'REVISE',90);
test({C1:'fail',A1:'fail'},'PASS',90);
test({C2:'fail',D3:'fail',E4:'fail'},'REVISE',85);
test({},'BLOCKED',100,['Outside authorized scope']);
assert.throws(()=>grade(template));
const baseline=read('examples/intake-original.svg');
const strip=s=>s.replace(/<style>[\s\S]*?<\/style>/,'');
for(const p of json('references/profiles.json').profiles){
 const demo=read('examples/'+p.id+'.svg');
 assert.equal(strip(demo),strip(baseline),'Unexpected structural change in '+p.id);
 assert(demo.includes('fill:'+p.preview.canvas));
 assert(read('references/'+p.guide).length>50);
 const tok=json('references/'+p.tokens);
 const roles={canvas:'paper',surface:'card',text:'ink',secondary:'muted',accent:'yellow',onAccent:'ink',line:'ink',shadow:'shadow'};
 for(const [key,h] of Object.entries(p.preview)){
  const base=p.id==='cream-paper-with-ink-illustrations'?roles[key]:key;
  assert.equal(tok.base.color[base].$value.hex.toUpperCase(),h);
 }
}
console.log('Score thresholds, critical failures, unknowns, profile colors and SVG preservation passed.');

import {profileName} from './profile-name.mjs';
const idsSeen=new Set();
for(const p of json('references/profiles.json').profiles){
 const actual=profileName(p);
 assert.equal(actual.name,p.name);assert.equal(actual.id,p.id);
 assert.equal(p.visualEvidence.length,2);assert(!idsSeen.has(p.id));idsSeen.add(p.id);
}
assert.throws(()=>profileName({surface:'Example Company',detail:'Red Outlines',sourceNames:['Example Company']}));
assert.throws(()=>profileName({surface:'Board Report',detail:'Teal Accents'}));
console.log('Descriptive name, evidence shape, uniqueness and source checks passed.');

const mark=status=>({status,evidence:'Synthetic fixture'});
const record={...json('examples/review.json'),communicationApproach:'visual_storytelling'};
assert.equal(grade(record).verdict,'UNVERIFIED');
record.storyChecks=Object.fromEntries(json('references/communication.json').storyChecks.map(c=>[c.id,mark('pass')]));
assert.equal(grade(record).verdict,'PASS');
for(const id of Object.keys(record.storyChecks)){
 record.storyChecks[id]=mark('fail');assert.equal(grade(record).verdict,'BLOCKED');
 record.storyChecks[id]=mark('unverified');assert.equal(grade(record).verdict,'UNVERIFIED');
 record.storyChecks[id]=mark('pass');
}
assert.throws(()=>grade({...record,communicationApproach:'delegate'}));
assert.throws(()=>grade({...record,communicationApproach:''}));
assert.throws(()=>grade({...record,communicationApproach:'steps'}));
console.log('Required communication approach and six visual story checks passed.');
