import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

const asset = name => JSON.parse(readFileSync(new URL("../assets/" + name + ".json", import.meta.url), "utf8"));
export const workflow = asset("workflow");
const { phases, schema, version } = workflow;
const fields = phases.flatMap(p => p.requires);
const present = value => typeof value === "string" && value.trim().length > 0;
const assert = (ok, message) => { if (!ok) throw new Error(message); };

export function start(org, project, phase = phases[0].name) {
  for (const id of [org, project]) {
    assert(present(id) && /^[A-Za-z0-9_-]{1,64}$/.test(id), "Expected organization and project codes");
  }
  assert(phases.some(p => p.name === phase), "Unknown phase");
  return { schema, version, org, project, phase, evidence: {}, blockers: [], decisions: [] };
}

export function review(record, org, project) {
  assert(record?.org === org && record?.project === project, "Workspace mismatch");
  start(org, project, record.phase);
  assert(record.schema === schema, "Unsupported schema. Preserve the original and review migration.");
  const index = phases.findIndex(p => p.name === record.phase);
  const { evidence, blockers, decisions } = record;
  assert(index >= 0 && evidence && typeof evidence === "object" && !Array.isArray(evidence)
    && Array.isArray(blockers) && blockers.every(present) && Array.isArray(decisions), "Invalid project record");
  assert(Object.keys(evidence).every(key => fields.includes(key)), "Unknown evidence field");
  const missing = phases.slice(0, index + 1).flatMap(p => p.requires).filter(key => {
    const e = evidence[key];
    return !(e?.verified === true && [e.value, e.source, e.date].every(present));
  });
  const latest = decisions.at(-1);
  const hold = blockers.length || missing.length ||
    ["Hold", "Rollback", "Stop"].includes(latest?.outcome);
  return { phase: record.phase, question: phases[index].question, missing, blockers,
    status: hold ? "Hold" : "Human review required" };
}

function run() {
  const { positionals: [command, file, org, project, phase] } = parseArgs({ allowPositionals: true });
  if (command === "checklist") {
    console.log("ID,Area,Practice,Severity,Control,Status,Blocks release,Owner,Evidence");
    for (const c of asset("readiness")) {
      const cells = [c.id, c.area, c.practice, c.severity, c.control];
      console.log(cells.map(v => '"' + v.replaceAll('"', '""') + '"').join(",") + ",Unassessed,,,");
    }
    return;
  }
  if (command === "init") {
    const data = start(org, project, phase);
    writeFileSync(file, JSON.stringify(data, null, 2) + "\n", { flag: "wx", mode: 0o600 });
    return;
  }
  assert(command === "status", "Expected init, status or checklist");
  const result = review(JSON.parse(readFileSync(file, "utf8")), org, project);
  console.log(JSON.stringify(result, null, 2));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { run(); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
