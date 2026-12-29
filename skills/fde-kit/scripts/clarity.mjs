import { readFileSync } from "node:fs";
import { workflow } from "./fde.mjs";

export const guide = JSON.parse(readFileSync(new URL("../assets/clarity.json", import.meta.url), "utf8"));
const known = new Set(guide.plays.map(p => p.id));
const text = x => typeof x === "string" && x.trim().length > 0;
const requireValue = (ok, why) => { if (!ok) throw new Error(why); };

export function renderGuide() {
  return [
    "## CLARITY " + guide.version,
    "Ask one useful question at a time. Confirm the phase independently. Recheck access at any phase.",
    ...guide.steps.map(s => "- **" + s.name + "** - " + s.ask),
    "", "### Choose by situation",
    ...guide.plays.map(p => "- **" + p.situation + "** → " + p.id + " " + p.name),
    "",
    "Follow incident procedures first. Pause affected work for P05 if access is unclear. Keep the current phase until a human confirms a change.",
    "Use an existing approved record. Link each promise to the conversation with an owner and date. Keep recipient feedback separate from measured results.",
    "Procedure IDs refer to an optional local library. Ask for the authorized reference if absent. Do not invent a checklist.",
    ...guide.plays.flatMap(p => [
      "", "### " + p.id + " " + p.name, "",
      "Typical phase: " + p.phases.join(", ") + ". Optional procedure IDs: " + p.procedures.join(", ") + ".", "",
      "- **Ask** " + p.ask,
      "- **Why** " + p.purpose,
      "- **Try** " + p.action,
      "- **Check** " + p.check,
      "- **Leave** " + p.leave + ". Ask what the recipient can now decide or do."
    ])
  ].join("\n");
}

// A separate, optional index. Never write a project record or decide authorization.
export function reviewEngagements(index, org, project) {
  requireValue(index?.schema === 1 && index.org === org && index.project === project
    && [org, project].every(text), "Scope or index schema mismatch");
  const ids = new Set(), gaps = [], linked = new Set();
  function register(item) {
    requireValue(text(item?.id) && !ids.has(item.id), "Missing or duplicate ID");
    ids.add(item.id);
  }
  for (const key of ["engagements", "actions", "activities", "permissions"])
    requireValue(Array.isArray(index[key]), "Missing " + key);
  const engagements = new Set(), actions = new Set();
  for (const e of index.engagements) {
    register(e);
    requireValue(known.has(e.play) && workflow.phases.some(p => p.name === e.phase), "Unknown play or phase");
    engagements.add(e.id);
  }
  for (const a of index.actions) {
    register(a);
    requireValue(engagements.has(a.engagementId) && text(a.task), "Invalid action link or task");
    actions.add(a.id);
    linked.add(a.engagementId);
    requireValue(["Open","In progress","Blocked","Done","Cancelled"].includes(a.status), "Unknown status");
    if (["Done","Cancelled"].includes(a.status)) continue;
    if (!text(a.owner)) gaps.push(a.id + ": owner");
    if (!text(a.due) || !/^\d{4}-\d\d-\d\d$/.test(a.due)
      || !Number.isFinite(Date.parse(a.due)) || new Date(a.due).toISOString().slice(0,10) !== a.due)
      gaps.push(a.id + ": date");
  }
  for (const id of engagements) if (!linked.has(id)) gaps.push(id + ": follow-up");
  const evidence = new Set();
  for (const a of index.activities) {
    register(a);
    requireValue(actions.has(a.actionId), "Unknown action");
    if (text(a.evidenceId)) evidence.add(a.evidenceId);
    else gaps.push(a.id + ": evidence");
  }
  const reviews = index.permissions.map(p => {
    register(p);
    requireValue(evidence.has(p.evidenceId), "Unknown evidence");
    const complete = p.verified === true && p.permission === "Approved" && p.classification === "Cleared extract"
      && [p.version,p.audience,p.reference,p.reviewedOn].every(text);
    return { id: p.id, status: p.permission === "Revoked" ? "Revoked" : complete ? "Human review required" : "Private" };
  });
  return { gaps, reviews };
}
