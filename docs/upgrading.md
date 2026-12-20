# Sync the kit source

For updates inside an application, follow [Update a saved profile](using-adsk.md#2-update-a-saved-profile).

## Kit maintainers

Work from the repository root. Edit first-party skills under `skills/<name>/` and keep Cursor commands thin. See [skill authoring](skill-authoring.md) for validation and evaluation requirements.

1. After adding or removing a skill, run `./scripts/sync-adsk.sh kit` to refresh discovery links.
2. Run `./scripts/sync-adsk.sh self-check`. Entries in `.agents/skills/` and `.cursor/skills/` must be symlinks to the source. Keep upstream installs and `skills-lock.json` out of the kit.
3. For profile, command or stock rule changes, run `npm run snapshot:create-adsk` and inspect the package snapshot diff.
4. Follow [contribution checks](../CONTRIBUTING.md) and open a PR. Use the [release guide](RELEASE.md) when the changes should reach npm.

## Maintain the FDE Kit

| Edit | Source under skills/fde-kit | Check |
| --- | --- | --- |
| Phase or evidence requirement | [workflow.json](../skills/fde-kit/assets/workflow.json) | Status and generated guide agree |
| Conversation and play routing | [clarity.json](../skills/fde-kit/assets/clarity.json) | Rebuild Guide.md, check index examples and review procedure IDs |
| Pilot procedure | [Pilot runbook](../skills/fde-kit/references/pilot-runbook.md) | Check the phase definitions, pilot evals and exported copies |
| Agent instructions | [SKILL.md](../skills/fde-kit/SKILL.md) | Trigger and output cases in evals |
| Readiness practices | [readiness.json](../skills/fde-kit/assets/readiness.json) | CSV includes stable IDs and starts unassessed |
| Brief and handoff format | [outputs.md](../skills/fde-kit/references/outputs.md) | Review the rendered templates |
| Workflow drawings | [Mermaid sources](../skills/fde-kit/assets/diagrams) | Render and inspect affected paths |

For example, when adding a required field, edit the phase definition, add a
missing-field case, and review older records. Increment the schema for breaking
changes and document migration and recovery before shipping. Never silently
rewrite prior decisions. Keep organizational rules and live records out of the pack.

Follow the kit checks above. From a clean checkout, run the FDE checks and build into a new directory.

```sh
./scripts/check-skills-ci.sh skills/fde-kit
node --test tests/fde.test.mjs
node scripts/build-fde.mjs ../fde-review
```

The build includes the pilot runbook, phase guide,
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
