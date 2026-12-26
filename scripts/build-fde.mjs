// Build a reviewable, offline edition without reading any adopter workspace.
import { mkdirSync, mkdtempSync, rmSync, readFileSync, writeFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { workflow } from "../skills/fde-kit/scripts/fde.mjs";

import { renderGuide } from "../skills/fde-kit/scripts/clarity.mjs";

const source = fileURLToPath(new URL("../skills/fde-kit/", import.meta.url));
const [, , destination, option, ...extra] = process.argv;
if (!destination || destination.startsWith("-") || extra.length || (option && option !== "--office")) {
  throw new Error("Usage: node scripts/build-fde.mjs <new-directory> [--office]");
}
const output = resolve(destination);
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
  "[Run a two-week pilot](Pilot-Runbook.md)",
  "Use one approved workspace per organization. A human owns each decision.",
  renderGuide(),
  ...phases,
  "## Diagrams",
  ...diagrams.map(name => "- [" + name + "](" + name + ")"),
  "The architecture diagram includes proposed integrations. This edition operates locally.",
].join("\n\n") + "\n");
const pilotPath = "references/pilot-runbook.md";
const pilot = read(pilotPath);
emit("Pilot-Runbook.md", pilot);
if (option === "--office") {
  const temp = mkdtempSync(join(tmpdir(), "fde-export-"));
  try {
    const doc = join(temp, "Pilot-Runbook.docx");
    // Keep each numbered section together without embedding Office markup in GitHub docs.
    const pageBreak = '```{=openxml}\n<w:p><w:r><w:br w:type="page"/></w:r></w:p>\n```\n\n';
    const input = pilot.replace(/^## [2-9]\. /gm, pageBreak + "$&");
    execFileSync("pandoc", ["-f", "gfm+raw_attribute", "-o", doc], { input });
    const profile = pathToFileURL(join(temp, "profile")).href;
    execFileSync("soffice", ["-env:UserInstallation=" + profile, "--headless",
      "--convert-to", "pdf", "--outdir", temp, doc]);
    for (const name of ["Pilot-Runbook.docx", "Pilot-Runbook.pdf"]) {
      emit(name, readFileSync(join(temp, name)));
    }
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}
emit("Templates.md", read("references/outputs.md"));
emit("Readiness.csv", execFileSync(process.execPath, [join(source, "scripts/fde.mjs"), "checklist"]));
for (const name of ["SKILL.md", "scripts/fde.mjs", pilotPath, "references/records.md", "references/outputs.md",
  "assets/clarity.json", "references/clarity.md", "scripts/clarity.mjs",
  "references/knowledge-factory.md", "scripts/knowledge.mjs",
  "assets/readiness.json", "assets/workflow.json", ...diagrams.map(f => "assets/diagrams/" + f)]) {
  const file = "fde-kit/" + name;
  mkdirSync(join(output, file, ".."), { recursive: true });
  emit(file, name === pilotPath ? pilot : read(name));
}
const { version, framework, schema } = workflow;
const commit = execFileSync("git", ["rev-parse", "HEAD"], { cwd: source, encoding: "utf8" }).trim();
writeFileSync(join(output, "manifest.json"), JSON.stringify({
  version, framework, schema, commit, sha256: hashes,
}, null, 2) + "\n");
