# FDE Kit | Pilot

Use the optional `fde` pack to decide what to test next in a customer engagement.
It installs [fde-kit](../skills/fde-kit/SKILL.md) and leaves profile defaults alone.
The skill is a local guide. It cannot authorize production, access a customer
system or determine whether a cited measurement is true.

**Start here:** [Run a two-week pilot](fde/pilot-runbook.md) with a fictional routing example, prompts, a scorecard and handoff criteria.

## Install or update

Use create-adsk 0.4.0 or later. Run from the application root on a clean branch.

```sh
# New adopter
npx create-adsk@latest --profile delivery --yes --packs fde

# Existing adopter, preserving the current profile and pack choices
npx create-adsk@latest update --packs fde --dry-run
npx create-adsk@latest update --packs fde
npx create-adsk@latest status
```

Start with a clean branch and review the diff before adopting an update. The
update command refreshes installed skills and Cursor wiring as usual. It adds
newly selected packs once. It does not remove other packs, upgrade customer
records or roll back partially written files if an external installer fails.
After registration, use ordinary `npx create-adsk@latest update` for refreshes.
Status checks the first-party skill marker. A missing marker requires a reinstall
of the skill, since saved selections are not treated as new installs.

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
| Pilot procedure | [Runbook](fde/pilot-runbook.md) and [agent guidance](../skills/fde-kit/references/pilot.md) | Review both against the phase definitions and pilot evals |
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
