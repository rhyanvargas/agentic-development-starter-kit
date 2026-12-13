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
  for (const phase of workflow.phases) {
    assert.ok(guide.includes(phase.question));
    for (const field of phase.requires) assert.ok(guide.includes("- [ ] " + field));
  }
  for (const [file, expected] of Object.entries(manifest.sha256)) {
    assert.equal(createHash("sha256").update(readFileSync(join(out, file))).digest("hex"), expected);
  }
});
