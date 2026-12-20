# FDE Kit quick start

Use the [pilot runbook](../skills/fde-kit/references/pilot-runbook.md) to choose a starting phase, initialize a record, compare results and hand off ownership. It ships inside the skill.

## Install or update

From the [application root](using-adsk.md), choose one path.

**New installation** with the delivery profile

```sh
npx create-adsk@latest --profile delivery --packs fde --yes
```

**Existing installation** with `.adsk/config.json`. Review the preview before applying the change. Your profile and existing packs are preserved.

```sh
npx create-adsk@latest update --packs fde --dry-run
npx create-adsk@latest update --packs fde
```

Run `npx create-adsk@latest status` and review the Git diff. Status checks the skill marker. Confirm that `.agents/skills/fde-kit/references/pilot-runbook.md` is present. For [later updates](using-adsk.md#2-update-a-saved-profile), use the saved selection. If a selected skill is missing, reinstall it.

**Offline edition** - Open `Pilot-Runbook.md` and run local commands from the included `fde-kit` directory.

## Choose a play

Use the [CLARITY map](../skills/fde-kit/assets/clarity.json) for the conversation and the [optional engagement index](../skills/fde-kit/references/clarity.md) for follow-up. Confirm the actual delivery phase independently. Existing project files need no migration.

## Start a pilot

Give your approved agent the organization code, project code and approved storage location outside the repository. Keep sensitive evidence in that workspace.

- **Kickoff** - “Use fde-kit to identify our current phase and the smallest reversible test. Ask one question at a time.”
- **Daily** - “Resume this FDE pilot. What changed, and who should collect which evidence next?”
- **Weekly** - “Use fde-kit to draft a decision for review. Show matched results, unresolved blockers and the next owner.”

The agent cannot authorize deployment or disclosure. For kit changes and exports, see [Maintain the FDE Kit](upgrading.md#maintain-the-fde-kit).
