# FDE Kit quick start

Use the optional `fde` pack to guide a customer engagement from discovery to a measured outcome. The [pilot runbook](../skills/fde-kit/references/pilot-runbook.md) travels with the skill and includes a fictional routing experiment, scorecard and handoff criteria. A human owns each phase decision.

## Install or update

Use Git, Node.js 22.12.0 or later, npm and create-adsk 0.4.0 or later. Start on a clean branch in the application root. Choose one path.

**First installation**

```sh
npx create-adsk@latest --profile delivery --yes --packs fde
```

**Existing installation** with `.adsk/config.json`. Inspect the preview before applying the update.

```sh
npx create-adsk@latest update --packs fde --dry-run
npx create-adsk@latest update --packs fde
```

Run `npx create-adsk@latest status` and `git status --short`. Check the selected packs, drift and overlaps. Open `.agents/skills/fde-kit/references/pilot-runbook.md` to verify the full guide is present. Status only checks the skill marker.

Use `npx create-adsk@latest update` for later refreshes. Updates preserve existing pack choices and leave engagement records alone. If the installed skill is missing, reinstall it. Inspect partial writes after installer failures.

**Offline edition.** Open `Pilot-Runbook.md` and use the included `fde-kit` directory for local commands. The record script runs with Node.js 20 or later.

## Start a pilot

Use an approved agent and keep evidence outside the repository. Replace the placeholders before sending. Approval to run a pilot does not authorize deployment or disclosure.

### Kickoff

> Use fde-kit for [organization] and [project]. Confirm the approved record and actual phase. Ask one question at a time. Identify the most important missing evidence, compare a simpler option and propose one reversible test with an owner. Wait for confirmation before editing or advancing. Do not deploy.

### Daily check-in

> Use fde-kit to resume this pilot. What changed, what remains unverified and which uncertainty matters most? Give me one action, its owner and the evidence to collect. Separate my contribution from team work.

### Weekly review

> Use fde-kit for this pilot review. Compare the matched results, failures and tradeoffs. Identify missing controls and unresolved risks. Draft a decision for human review with evidence IDs, owner and follow-up date. Leave unsupported outcomes unknown.

## Try a synthetic engagement

Ask the agent “Resume my FDE pilot in Validate. Staff say lookups are faster,
but we have no matched sample. What should we measure next?” Expect a hold,
one comparable experiment and a named owner role. An administrator can
review the [local record format](../skills/fde-kit/references/records.md).
Keep project evidence in approved storage outside the kit. A recorded outcome
does not clear a claim for external use.

## Change one source and verify the result

| Edit | Source under skills/fde-kit | Check |
| --- | --- | --- |
| Phase or evidence requirement | [workflow.json](../skills/fde-kit/assets/workflow.json) | Status and generated guide agree |
| Pilot procedure | [Pilot runbook](../skills/fde-kit/references/pilot-runbook.md) | Check the phase definitions, pilot evals and exported copies |
| Agent instructions | [SKILL.md](../skills/fde-kit/SKILL.md) | Trigger and output cases in evals |
| Readiness practices | [readiness.json](../skills/fde-kit/assets/readiness.json) | CSV includes stable IDs and starts unassessed |
| Brief and handoff format | [outputs.md](../skills/fde-kit/references/outputs.md) | Review the rendered templates |
| Workflow drawings | [Mermaid sources](../skills/fde-kit/assets/diagrams) | Render and inspect affected paths |

For example, when adding a required field, edit the phase definition, add a
missing-field case, and review older records. Increment the schema for breaking
changes and document migration and recovery before shipping. Never silently
rewrite prior decisions. Keep organizational rules and live records out of the pack.

Run from the kit root. Refresh the installer snapshot when registry or wiring
changes. Commit the reviewed sources and tests before making a release.

```sh
./scripts/sync-adsk.sh kit
./scripts/prepare-create-adsk-snapshot.sh
./scripts/check-skills-ci.sh skills/fde-kit
npm run typecheck -w create-adsk
npm test -w create-adsk
node --test tests/fde.test.mjs
node scripts/build-fde.mjs ../fde-review
```

Use a fresh destination. The build includes the pilot runbook, phase guide,
templates, control CSV, Mermaid sources and installable skill. Verify the
commit and SHA-256 manifest before distributing the edition.

To generate Word and PDF copies from the same runbook, install Pandoc and
LibreOffice (`soffice` on PATH) and run from a clean checkout.

```sh
node scripts/build-fde.mjs ../fde-office-review --office
```

A failed export can leave a partial directory. Discard it and retry in a
new directory. Never distribute a build without its completed manifest.
Review page breaks and commands before manually uploading the approved
edition to Drive. Keep organization-specific examples and evidence private.
Edit the Markdown source for future changes. Restore the previous edition
and record backup if a pilot fails.
