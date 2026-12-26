import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const skill = join(root, "skills/reverse-design");
const read = path => readFileSync(path, "utf8");
const json = path => JSON.parse(read(path));
const run = (...args) => execFileSync(process.execPath, args, { cwd: skill, encoding: "utf8" }).trim();
function temp(t) {
  const dir = mkdtempSync(join(tmpdir(), "adsk-design-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test("installer snapshot and offline brief agree with the portable skill", () => {
  for (const name of ["profiles.json", "recommended-skills.json"]) {
    assert.equal(read(join(root, "packages/create-adsk/kit-snapshot", name)), read(join(root, name)));
  }
  const marker = join(root, "packages/create-adsk/kit-snapshot/skills/reverse-design/SKILL.md");
  assert.equal(read(marker), "# reverse-design\n");
  const html = read(join(skill, "assets/Design-Brief.html"));
  const ref = name => json(join(skill, "references", name + ".json"));
  const embedded = (prefix, suffix) => JSON.parse(html.split(prefix)[1].split(suffix)[0]);
  assert.deepEqual(embedded("const profiles=", ",svgs="), ref("profiles").profiles);
  assert.deepEqual(embedded(",groups=", ";\n"), ref("rubric").categories);
  assert.deepEqual(embedded("const methods=", ";\n"), ref("communication"));
  run("scripts/test.mjs");
  run("scripts/build.mjs", "--check");
});

test("plugin installs a self-contained skill with a safe, prefilled brief", t => {
  const dir = temp(t);
  const output = join(dir, "marketplace");
  const builder = join(root, "scripts/build-design-system.mjs");
  run(builder, output);
  assert.notEqual(spawnSync(process.execPath, [builder, output]).status, 0);
  const [entry] = json(join(output, ".agents/plugins/marketplace.json")).plugins;
  assert.equal(entry.name, "plugin-design-system");
  const plugin = join(output, entry.source.path);
  const manifest = json(join(plugin, "plugin.json"));
  const codex = json(join(plugin, ".codex-plugin/plugin.json"));
  assert.equal(manifest.name, entry.name);
  assert.equal(codex.name, manifest.name);
  assert.equal(codex.version, manifest.version);
  const copy = join(plugin, codex.skills, "reverse-design");
  assert.equal(read(join(copy, "SKILL.md")), read(join(skill, "SKILL.md")));
  const input = join(dir, "answers.json");
  const brief = join(dir, "brief.html");
  writeFileSync(input, JSON.stringify({ audience: "Reviewers </script>" }));
  run(join(copy, "scripts/prepare-brief.mjs"), input, brief);
  assert.match(read(brief), /Reviewers \\u003c\/script\\u003e/);
  execFileSync(process.execPath, ["scripts/test.mjs"], { cwd: copy });
});

test("catalog pins immutable versions and rejects mixed or blocked reviews", t => {
  const dir = temp(t);
  const base = ["scripts/catalog.mjs", join(dir, "profiles")];
  const catalog = (...args) => run(...base, ...args);
  const reject = (...args) => assert.equal(spawnSync(process.execPath, [...base, ...args], { cwd: skill }).status, 1);
  const id = "white-canvas-with-teal-accents";
  const first = catalog("save", id);
  assert.equal(first, id + "@1.0");
  reject("save", id);
  const file = join(dir, "new.json");
  const snapshot = json(join(base[1], first + ".json"));
  writeFileSync(file, JSON.stringify({ ...snapshot, version: "1.1" }));
  const second = catalog("import", file);
  catalog("use", second);
  const review = "examples/review.json";
  reject("check", review);
  reject("use", "../" + first);
  assert.equal(JSON.parse(catalog("list")).active, second);
  catalog("use", first);
  assert.equal(JSON.parse(catalog("check", review)).consistent, true);
  const other = json(join(skill, review));
  writeFileSync(file, JSON.stringify({ ...other, profile: second }));
  reject("check", review, file);
  other.checks.A2.status = "fail";
  writeFileSync(file, JSON.stringify(other));
  reject("check", review, file);
});
