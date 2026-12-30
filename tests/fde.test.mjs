import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { review, start, workflow } from "../skills/fde-kit/scripts/fde.mjs";

const cli = fileURLToPath(new URL("../skills/fde-kit/scripts/fde.mjs", import.meta.url));
const run = (...args) => execFileSync(process.execPath, [cli, ...args], { encoding: "utf8", stdio: "pipe" });
const check = record => review(record, "demo", "pilot");

test("resume across processes without overwriting the existing project", t => {
  const dir = mkdtempSync(join(tmpdir(), "fde-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const file = join(dir, "pilot.json");
  run("init", file, "demo", "pilot", "Validate");
  const saved = readFileSync(file, "utf8");
  assert.throws(() => run("init", file, "demo", "pilot"), /EEXIST/);
  const result = JSON.parse(run("status", file, "demo", "pilot"));
  assert.equal(result.phase, "Validate");
  assert.ok(result.missing.includes("sampleAndMethod"));
  assert.equal(saved, readFileSync(file, "utf8"));
});

test("reject mismatched scopes, invalid phases and unsupported schemas", () => {
  const project = start("demo", "pilot");
  assert.throws(() => check({ ...project, org: "other" }), /mismatch/);
  assert.throws(() => check({ ...project, project: "other" }), /mismatch/);
  assert.throws(() => check({ ...project, phase: "Ship" }), /phase/);
  assert.throws(() => check({ ...project, schema: 99 }), /schema/);
});

test("all six gates are cumulative and never approve a release", () => {
  const p = start("demo", "pilot");
  assert.equal(workflow.phases.length, 6);
  for (const phase of workflow.phases) {
    p.phase = phase.name;
    assert.equal(check(p).status, "Hold");
    for (const key of phase.requires) {
      p.evidence[key] = { value: "fixture", source: "E-01", date: "2026-01-01", verified: true };
    }
    assert.equal(check(p).status, "Human review required");
  }
  p.blockers.push("failed recovery");
  assert.equal(check(p).status, "Hold");
  p.blockers = [];
  p.decisions.push({ outcome: "Rollback" });
  assert.equal(check(p).status, "Hold");
  p.decisions = [];
  p.evidence.baseline.verified = false;
  delete p.evidence.handoffRecord.source;
  assert.deepEqual(check(p).missing, ["baseline", "handoffRecord"]);
});

test("control export starts with 61 distinct unassessed rows", () => {
  const rows = run("checklist").trim().split("\n").slice(1);
  assert.equal(rows.length, 61);
  assert.equal(new Set(rows.map(row => row.split(",")[0])).size, 61);
  assert.ok(rows.every(row => row.endsWith(",Unassessed,,,")));
});

test("portable pack matches the workflow and manifest", async t => {
  const { createHash } = await import("node:crypto");
  const dir = mkdtempSync(join(tmpdir(), "fde-build-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const out = join(dir, "release");
  execFileSync(process.execPath, [fileURLToPath(new URL("../scripts/build-fde.mjs", import.meta.url)), out]);
  const manifest = JSON.parse(readFileSync(join(out, "manifest.json"), "utf8"));
  assert.equal(manifest.schema, workflow.schema);
  const offline = join(out, "fde-kit");
  const pilotPath = "references/pilot-runbook.md";
  const runbook = readFileSync(new URL("../skills/fde-kit/" + pilotPath, import.meta.url), "utf8");
  for (const name of ["Pilot-Runbook.md", "fde-kit/" + pilotPath]) {
    assert.ok(manifest.sha256[name]);
    assert.equal(readFileSync(join(out, name), "utf8"), runbook);
  }
  const instructions = readFileSync(join(offline, "SKILL.md"), "utf8");
  assert.ok(instructions.includes(pilotPath));
  for (const [, resource] of instructions.matchAll(/`((?:assets|references)\/[^`]+)`/g)) {
    assert.ok(manifest.sha256["fde-kit/" + resource], "Missing skill resource: " + resource);
  }
  assert.doesNotMatch(runbook, /npx create-adsk|\.\.\/docs\//);
  for (const phase of workflow.phases) assert.ok(runbook.includes("**" + phase.name + "**"));
  const record = join(dir, "routing.json");
  const invoke = (...args) => execFileSync(process.execPath, ["scripts/fde.mjs", ...args], { cwd: offline });
  invoke("init", record, "demo", "routing", "Validate");
  const result = JSON.parse(invoke("status", record, "demo", "routing"));
  assert.equal(result.status, "Hold");
  assert.ok(result.missing.includes("baseline"));
  const guide = readFileSync(join(out, "Guide.md"), "utf8");
  assert.ok(guide.includes("(Pilot-Runbook.md)"));
  const installed = JSON.parse(readFileSync(join(offline, "assets/clarity.json"), "utf8"));
  for (const play of installed.plays) {
    const heading = "### " + play.id + " " + play.name;
    assert.ok(guide.includes(heading), heading);
    const section = guide.split(heading)[1].split("\n##")[0];
    for (const field of ["ask", "purpose", "action", "check", "leave"]) {
      assert.ok(play[field]?.trim() && section.includes(play[field]), play.id + " " + field);
    }
    for (const id of play.procedures) assert.ok(section.includes(id), id);
  }
  assert.ok(guide.includes(renderGuide()));
  assert.ok(manifest.sha256["fde-kit/scripts/clarity.mjs"]);
  for (const phase of workflow.phases) {
    assert.ok(guide.includes(phase.question));
    for (const field of phase.requires) assert.ok(guide.includes("- [ ] " + field));
  }
  for (const [file, expected] of Object.entries(manifest.sha256)) {
    assert.equal(createHash("sha256").update(readFileSync(join(out, file))).digest("hex"), expected);
  }
});

import { guide, renderGuide, reviewEngagements } from "../skills/fde-kit/scripts/clarity.mjs";

test("CLARITY map is complete and keeps governance cross-phase", () => {
  assert.equal(guide.steps.map(s => s.name[0]).join(""), "CLARITY");
  assert.equal(guide.steps[4].name, "Increase Value");
  assert.equal(guide.steps[6].name, "Yield Feedback");
  assert.deepEqual(guide.plays.map(p => p.id), ["P01","P02","P03","P04","P05","P06","P07"]);
  assert.deepEqual(guide.plays[4].phases, workflow.phases.map(p => p.name));
  assert.equal(new Set(guide.plays.flatMap(p => p.procedures)).size, 20);
  for (const p of guide.plays) assert.ok(renderGuide().includes(p.situation));
});

const example = () => JSON.parse(readFileSync(new URL("../skills/fde-kit/references/clarity.md", import.meta.url), "utf8").split("```json")[1].split("```")[0]);
const inspect = x => reviewEngagements(x, "demo", "pilot");

test("two commitments remain distinct and no project mutation is needed", () => {
  const x = example();
  x.actions.push({ ...x.actions[0], id: "A-2", due: "2028-02-29", owner: "" });
  const copy = structuredClone(x);
  assert.deepEqual(inspect(x).gaps, ["A-1: date","A-2: owner"]);
  assert.deepEqual(x, copy);
  x.actions[1].id = "A-1";
  assert.throws(() => inspect(x), /duplicate/);
  assert.throws(() => inspect({ ...x, org: "other" }), /mismatch/);
  assert.throws(() => inspect({ ...x, engagements: [] }), /link/);
});

test("verification, audience review and revocation do not authorize export", () => {
  const x = example();
  const status = () => inspect(x).reviews[0].status;
  assert.equal(status(), "Private");
  const p = x.permissions[0];
  Object.assign(p, { permission:"Approved", classification:"Cleared extract", reference:"REF", reviewedOn:"2026-12-19" });
  assert.equal(status(), "Human review required");
  p.audience = "";
  assert.equal(status(), "Private");
  p.permission = "Revoked";
  assert.equal(status(), "Revoked");
  x.activities[0].evidenceId = "";
  assert.throws(() => inspect(x), /evidence/);
});

import { runFactory } from "../skills/fde-kit/scripts/knowledge.mjs";

test("discovery retrieval releases only current, verified, audience-cleared wording", t => {
  const temp = mkdtempSync(join(tmpdir(), "knowledge-"));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const dir = join(temp, "private");
  const act = (operation, input) => runFactory(dir, operation, input);
  act("init");
  const source = { source:"interview", version:"1", owner:"curator", locator:"demo://private-source" };
  act("register", source);
  const approval = (claim, wording) => ({claim, wording, audience:"panel", reviewer:"owner",
    reference:"private-approval", citation:"https://example.org/" + claim, expires:"2099-01-01"});
  const query = (audience="panel") => act("retrieve", {audience,play:"P01"});
  for (const [claim,kind,wording] of [
    ["work","Work contribution","Mapped a workflow."], ["secret","Measured outcome","Private fixture."],
    ["lab","Practice","Simulated an interview."]]) {
    act("propose", {...source,claim,kind,wording,play:"P01"});
    assert.throws(() => act("approve",approval(claim,wording)), /verified/);
    act("verify", {claim,reviewer:"verifier",reference:"private-review"});
    if (claim !== "secret") act("approve",approval(claim,wording));
  }
  assert.deepEqual(query(), [
    {kind:"Practice", wording:"Simulated an interview.",citation:"https://example.org/lab"},
    {kind:"Work contribution", wording:"Mapped a workflow.",citation:"https://example.org/work"}]);
  assert.deepEqual(query("other"), []);
  const work = approval("work","Mapped a workflow.");
  assert.throws(() => act("approve",{...work,wording:"Changed claim."}), /differs/);
  act("approve",{...work,audience:"archive",expires:"2000-01-01"});
  assert.deepEqual(query("archive"), []);
  act("withdraw",work);
  assert.deepEqual(query().map(x=>x.kind), ["Practice"]);
  act("flag",{claim:"lab",reason:"Correction requested"});
  assert.deepEqual(query(), []);
  act("approve",work);
  assert.throws(() => act("register",{...source,version:"2",replaces:"outdated"}), /mismatch/);
  assert.equal(query().length,1);
  act("register",{...source,version:"2",replaces:"1"});
  assert.deepEqual(query(), []);
  assert.throws(() => act("register",{...source,replaces:"2"}));
  assert.deepEqual(query(), []);
});

test("portable Knowledge Factory runs both retrievals in the documented P01 exercise", t => {
  const top = mkdtempSync(join(tmpdir(), "knowledge-pack-"));
  t.after(() => rmSync(top, { recursive: true, force: true }));
  const out = join(top, "pack");
  execFileSync(process.execPath,[fileURLToPath(new URL("../scripts/build-fde.mjs",import.meta.url)),out]);
  const kit = join(out,"fde-kit");
  const guide = readFileSync(join(kit,"references/knowledge-factory.md"),"utf8");
  const shell = guide.split("```sh\n")[1].split("```")[0];
  const lines = execFileSync("sh",["-eu"],{input:shell,cwd:kit,encoding:"utf8",
    env:{...process.env,TMPDIR:top},stdio:["pipe","pipe","pipe"]}).trim().split("\n").map(line=>JSON.parse(line));
  assert.equal(lines.length,2);
  assert.equal(lines[0][0].kind,"Practice");
  assert.deepEqual(lines[1],[]);
});
