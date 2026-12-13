# `.cursor/` (Cursor integration for ADSK)

Optional Cursor wiring for **The Agentic Development Starter Kit (ADSK)**.

## What’s here

| Path | Purpose |
|------|---------|
| `.cursor/commands/` | Slash commands — thin wrappers over skills |
| `.cursor/rules/` | Project Rules (`RULE.md`) — quality gates |
| `.cursor/skills/` | Relative symlinks → `../../skills/` (Cursor discovery) |
| `.cursor/templates/` | Copy-paste starters for new rules (`rule-templates.md`) |
| `.cursor/docs/specs/` | Generated feature specs (Cursor default; portable: `docs/specs/`) |
| `.cursor/plans/` | Implementation plans (Cursor default; portable: `docs/plans/`; YAML `todos` required) |

### Commands (shipped)

| Command | Skill / role |
|---------|----------------|
| `/quick-start`, `/draft-spec`, `/plan-impl`, `/implement-spec`, `/review`, `/extract-spec` | `spec-driven-workflow` |
| `/design-architecture` | `solution-architecture` |
| `/design-devops-strategy` | `devops-strategy-facilitator` |
| `/setup-releases` | `release-automation` |
| `/setup-socket` | `supply-chain-gate` |
| `/create-pr` | `pull-request-authoring` |
| `/optimize-skill` | `skill-optimizer` |
| `/update-readme` | `readme-authoring` |
| `/run-skill-evals` | Skill eval harness (maintainer) |
| `/sync-adsk` | Refresh the saved app profile or sync a kit checkout |

### Rules (shipped)

`project`, `project-cmds`, `testing`, `cursor-artifacts`, `skill-authoring`, `adopter-product`

## Sync the right repository

- **Application** - Follow [update a saved profile](../docs/using-adsk.md#2-update-a-saved-profile). The CLI bundles Cursor files. A kit clone is only needed for the manual script path.
- **Kit source** - Follow [kit maintenance](../docs/upgrading.md). Both discovery folders link to [first-party skills](../skills/). Keep playbooks there and keep commands thin.
