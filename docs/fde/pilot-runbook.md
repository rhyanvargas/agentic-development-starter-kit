# FDE Kit pilot runbook

Run one reversible experiment over two weeks. At the end, the service owner decides whether to continue, change course or stop. A documented Hold is a valid result.

The example is a fictional support assistant that routes questions to specialists. Use synthetic questions in an approved test environment. Replace the example codes, owners and thresholds. Do not include customer data, credentials or live project records in the kit.

## 1. Agree on the decision

Ask the service owner which task is failing and how they know. Observe a recent example, then complete this brief before changing anything.

| Item | Example or entry to complete |
| --- | --- |
| Customer task | Route a support request to the right specialist on the first attempt. |
| Decision | Should we test revised routing instructions with a wider group? |
| Roles | Engineer ___ / independent reviewer ___ / decision owner ___ |
| Boundaries | One instruction change. No model, permission or production changes. |
| Alternative | Keep current instructions and clarify the intake question. |
| Review | Date ___ / approved evidence folder ___ / recovery owner ___ |

Choose the phase that matches the work. Start in **Discover** if the task is unclear, **Define** to agree on targets, **Build** to create a candidate or **Validate** to compare an existing candidate. Record actual rollout evidence in **Deploy** and confirmed outcomes in **Measure**. Never invent earlier decisions to fill a gap.

## 2. Set up the project

Use an approved environment with Git, npm and Node.js 22.12.0 or later. Start in the application root on a clean branch. Review the proposed changes before applying them.

**Existing installation** with a saved `.adsk/config.json`

```sh
npx create-adsk@latest update --packs fde --dry-run
npx create-adsk@latest update --packs fde
```

**New installation** instead of the update commands

```sh
npx create-adsk@latest --profile delivery --packs fde --yes
```

Run `npx create-adsk@latest status` and `git status --short`. Confirm the pack is selected and investigate drift or overlaps. Then change directory to `.agents/skills/fde-kit`. For an offline edition with Node installed, skip the installer and enter the extracted `fde-kit` directory directly.

### Create or resume a record

Use an existing approved directory outside Git and managed skill folders. Replace the path, organization and project codes consistently. This Bash example assumes an existing candidate. Run init only once.

```sh
RECORD="/approved/demo/routing.json"
node scripts/fde.mjs init "$RECORD" demo routing Validate
```

To resume, return to the skill directory and set RECORD again. Run the following commands. The checklist prints CSV for the owner to assess.

```sh
node scripts/fde.mjs status "$RECORD" demo routing
node scripts/fde.mjs checklist
```

- **Hold** is expected for a blank record. Check missing evidence from all phases through the current one, active blockers and the latest decision.
- **Human review required** means the fields are present. The owner must still examine source quality and permissions.
- **Existing file or workspace mismatch** means stop and check the path and codes. Preserve the original. Never reset a record to clear a blocker.

### Kickoff prompt

> Use fde-kit for [organization] and [project]. Confirm the approved record and actual phase. Ask one question at a time. Identify the most important missing evidence, compare a simpler option and propose one reversible test with an owner. Wait for confirmation before editing or advancing. Do not deploy.

## 3. Run the comparison

### Week one | Establish the baseline

1. **Monday.** Agree on the task, owner and thresholds. Select a sample, for example 50 to 100 synthetic questions including ambiguous and unsupported requests.
2. **Tuesday.** Have a reviewer label the expected specialist or fallback before seeing outputs. Freeze the sample, scoring method, repeat count and timeout policy.
3. **Wednesday.** Run the baseline. Count timeouts as unsuccessful attempts. Record cost, latency and failure types using the same units throughout.
4. **Thursday.** Prepare or inspect one candidate change. Record exactly what you contributed, the excluded alternatives and how to restore the original.
5. **Friday.** Review disagreements and confirm the test plan. If labels or scoring change, rerun both versions.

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

**Daily, five minutes**

> Resume this pilot. What changed, what remains unverified and which uncertainty matters most? Give me one action, its owner and the evidence to collect. Separate my contribution from team work.

**Friday, thirty minutes**

> Compare the matched results, failures and tradeoffs. Identify missing controls and unresolved risks. Draft a decision for human review with evidence IDs, owner and follow-up date. Leave unsupported outcomes unknown.

Record the decision ID, date, role, outcome, reason, evidence IDs and next action. Use the keys in `assets/workflow.json` and record format in `references/records.md` inside the skill directory. Back up the original, preserve history, validate a staged copy with status and check for concurrent edits before replacing the record. Mark evidence verified only after source review.

- **Continue to human review** when targets and quality limits pass and required controls are verified. Deployment requires separate authorization.
- **Hold** for missing evidence, failed limits, unresolved blockers or unknown required controls. Assign a retry owner and date. A later human decision must explicitly supersede a blocking decision.
- **Stop** if the approach is unsuitable. After rollback return to Validate. Retain the current owner until the receiver demonstrates recovery and accepts the handoff.

### Evaluate the kit separately

Ask a second engineer to repeat setup and explain the decision unaided. Suggested targets are setup under ten minutes, a useful first action within five minutes and no lost decisions. Record friction, then choose whether to expand, adjust or stop the pilot.

Close with the customer-confirmed result, cost, adoption, remaining risks, operating owner and one lesson. Keep unconfirmed results unknown. For interviews or other external use, obtain clearance for the exact wording and audience. Never export private evidence.
