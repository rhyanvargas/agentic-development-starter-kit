// Build a reviewable, offline edition without reading any adopter workspace.
import { mkdirSync, readFileSync, writeFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { workflow } from "../skills/fde-kit/scripts/fde.mjs";

const source = fileURLToPath(new URL("../skills/fde-kit/", import.meta.url));
const output = process.argv[2];
if (!output) throw new Error("Provide a new output directory");
mkdirSync(output);
const hashes = {};
function emit(name, data) {
  writeFileSync(join(output, name), data, { flag: "wx" });
  hashes[name] = createHash("sha256").update(data).digest("hex");
}

const read = file => readFileSync(join(source, file), "utf8");
const phases = workflow.phases.map(p =>
  "## " + p.name + "\n\n" + p.question + "\n\n" + p.requires.map(key => "- [ ] " + key).join("\n")
);
const diagrams = readdirSync(join(source, "assets/diagrams")).filter(f => f.endsWith(".mmd")).sort();
for (const name of diagrams) emit(name, read("assets/diagrams/" + name));
emit("Guide.md", [
  "# FDE Kit " + workflow.version,
  "Use one approved workspace per organization. A human owns each decision.",
  ...phases,
  "## Diagrams",
  ...diagrams.map(name => "- [" + name + "](" + name + ")"),
  "The architecture diagram includes proposed integrations. This edition operates locally.",
].join("\n\n") + "\n");
emit("Templates.md", read("references/outputs.md"));
emit("Readiness.csv", execFileSync(process.execPath, [join(source, "scripts/fde.mjs"), "checklist"]));
for (const name of ["SKILL.md", "scripts/fde.mjs", "references/records.md", "references/outputs.md",
  "assets/readiness.json", "assets/workflow.json", ...diagrams.map(f => "assets/diagrams/" + f)]) {
  const file = "fde-kit/" + name;
  mkdirSync(join(output, file, ".."), { recursive: true });
  emit(file, read(name));
}
const { version, framework, schema } = workflow;
const commit = execFileSync("git", ["rev-parse", "HEAD"], { cwd: source, encoding: "utf8" }).trim();
writeFileSync(join(output, "manifest.json"), JSON.stringify({
  version, framework, schema, commit, sha256: hashes,
}, null, 2) + "\n");
