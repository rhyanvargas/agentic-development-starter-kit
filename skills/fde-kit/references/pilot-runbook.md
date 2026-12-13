# FDE Kit pilot runbook

Guide one reversible experiment. Adapt the two-week schedule to the project. Ask one question at a time and wait for human confirmation before editing a record or changing phase. At the end, the service owner decides whether to continue, change course or stop. A documented Hold is a valid result.

The example is a fictional support assistant that routes questions to specialists. Use synthetic questions in an approved test environment. Replace the example codes, owners and thresholds. Do not include customer data, credentials or live project records in the kit.

## 1. Agree on the decision

Confirm the organization, project, approved storage, decision owner and current phase before accessing evidence. Ask the service owner which task is failing and how they know. Observe a recent example, then complete this brief before changing anything.

| Item | Example or entry to complete |
| --- | --- |
| Customer task | Route a support request to the right specialist on the first attempt. |
| Decision | Should we test revised routing instructions with a wider group? |
| Roles | Engineer ___ / independent reviewer ___ / decision owner ___ |
| Boundaries | One instruction change. No model, permission or production changes. |
| Alternative | Keep current instructions and clarify the intake question. |
| Review | Date ___ / approved evidence folder ___ / recovery owner ___ |

Choose the phase that matches the work. Start in **Discover** if the task is unclear, **Define** to agree on targets, **Build** to create a candidate or **Validate** to compare an existing candidate. Record actual rollout evidence in **Deploy** and confirmed outcomes in **Measure**. Never invent earlier decisions to fill a gap.

## 2. Create or resume a record

Start in the installed skill directory (normally `.agents/skills/fde-kit`) or the offline edition’s `fde-kit` folder. Use Node.js 20 or later for the local record script. If file access is unavailable, offer a draft in chat and state that it has not been saved.

Use an approved absolute path outside the repository and managed skill folders, with a separate workspace for each organization. Confirm the parent directory exists. Replace the example path and codes throughout. The example assumes a candidate already exists.

**New engagement only.** After approval, initialize once with the actual phase.

```sh
RECORD="/approved/demo/routing.json"
node scripts/fde.mjs init "$RECORD" demo routing Validate
```

**Every session.** Set RECORD to the selected record path in the current shell. Read the latest decision before proposing work. Status is read-only. The checklist prints CSV for the authorized reviewer.

```sh
node scripts/fde.mjs status "$RECORD" demo routing
node scripts/fde.mjs checklist
```

- **Hold** is expected for a blank record. Check missing evidence from all phases through the current one, active blockers and the latest decision.
- **Human review required** means the fields are present. The owner must still examine source quality and permissions.
- **Existing file or workspace mismatch** means stop and check the path and codes. Preserve the original. Never reset a record to clear a blocker.

Coverage checks include prior phases. Preserve unverified gaps and identify who can resolve the highest-impact one. Never deploy from this runbook.

## 3. Run the comparison

### Week one | Establish the baseline

1. **Monday.** Agree on the task, owner and thresholds. Select a sample, for example 50 to 100 synthetic questions including ambiguous and unsupported requests.
2. **Tuesday.** Have a reviewer label the expected specialist or fallback before seeing outputs. Freeze the sample, scoring method, repeat count and timeout policy.
3. **Wednesday.** Run the baseline. Count timeouts as unsuccessful attempts. Record cost, latency and failure types using the same units throughout.
4. **Thursday.** Prepare or inspect one candidate change. Record exactly what you contributed, the excluded alternatives and how to restore the original.
5. **Friday.** Review disagreements and confirm the test plan. If labels, sample or scoring differ, hold the decision and rerun both versions on the same cases.

### Week two | Validate and decide

Run both versions under matched conditions. Ask a reviewer to inspect new failures. Review applicable checklist controls with the authorized owner. Restore the previous configuration in test and verify recovery.

| Measure | Baseline | Candidate | Agreed pass rule |
| --- | --- | --- | --- |
| Correct routes / all attempts | ___ / ___ | ___ / ___ | Gain of ___ percentage points |
| Critical failures | ___ | ___ | No new critical failures |
| Latency, p95 in ms | ___ | ___ | At most ___ ms |
| Cost per 100 requests | ___ | ___ | At most ___ |

**Illustration only.** A change from 40/50 to 44/50 is a gain of 8 percentage points. A new critical failure still means Hold. A synthetic result alone cannot establish customer benefit.

## 4. Review and hand off

**Daily, five minutes.** Report what changed and the highest-impact uncertainty. Give one next action, its owner and the evidence to collect. Separate personal contributions from team work.

**Weekly, thirty minutes.** Compare matched results, failures and tradeoffs. Identify missing controls and open risks. Draft a decision for the human owner with evidence IDs and a follow-up date. Leave unverified outcomes unknown.

Record the decision ID, date, role, outcome, reason, evidence IDs and next action. Use the installed skill’s workflow keys and local record format. Back up the original, preserve history, validate a staged copy with status and check for concurrent edits before replacing the record. Mark evidence verified only after source review.

- **Continue to human review** when targets and quality limits pass and required controls are verified. Deployment requires separate authorization.
- **Hold** for missing evidence, failed limits, unresolved blockers or unknown required controls. Assign a retry owner and date. A later human decision must explicitly supersede a blocking decision.
- **Stop** if the approach is unsuitable. After rollback return to Validate.

Retain the current owner until the receiver demonstrates recovery and accepts the handoff.

### Evaluate the kit separately

Ask a second engineer to repeat setup and explain the decision unaided. Suggested targets are setup under ten minutes, a useful first action within five minutes and no lost decisions. Record friction, then choose whether to expand, adjust or stop the pilot.

Close with the customer-confirmed result, cost, adoption, remaining risks, operating owner and one lesson. Keep unconfirmed results unknown. For interviews or other external use, obtain clearance for the exact wording and audience. Never export private evidence.
