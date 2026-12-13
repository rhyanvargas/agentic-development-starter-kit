# Use ADSK in an application

Run commands from the application root on a clean branch with Node.js 22.12.0+, npm and Git. If you maintain the kit source, use the [kit sync guide](upgrading.md).

## 1. Install a profile

Run `npx create-adsk@latest` and choose a [profile](../README.md#choose-a-profile). Start with **core** if you are unsure. For a repeatable delivery setup with the optional [FDE pack](fde.md), use this command instead.

```sh
npx create-adsk@latest --profile delivery --packs fde --yes
```

Check `.adsk/config.json` for the saved profile and packs. Inspect `.agents/skills/` and, when enabled, `.cursor/commands/` and `.cursor/rules/`. Review and commit the changes together. Run `npx create-adsk@latest --help` for target and scope options.

## 2. Update a saved profile

```sh
npx create-adsk@latest update --dry-run
npx create-adsk@latest update
npx create-adsk@latest status
git status --short
```

To add a pack, append `--packs fde` to both update commands. This keeps the existing selection. [Product discovery](product-value-loop.md) and [engineering methods](engineering-methods.md) are also available. Review the diff and check that project specs and organization rules are intact.

## 3. Investigate conflicts

- A nonzero `status` can mean drift. Read the report and compare local edits before updating.
- Use `npx create-adsk@latest overlaps --commands pre-sync` to preview command name collisions. After sync, `overlaps` compares saved-profile content with stock. Review conflicts with your team before deleting anything.
- Put [company policy](customizing-org-rules.md) in `.cursor/rules/org-*/`. Updates can rewrite stock commands. Reserve `--force-rules` for intentional resets of stock rules.

## 4. Add your own skill (your project only)

Create `.agents/skills/my-company-skill/SKILL.md` with a matching name, a description of when to use it and concise instructions. Follow the [authoring guide](skill-authoring.md). With the maintainer profile in Cursor, run `/optimize-skill` before sharing.

## 5. Evaluating skills (adopters)

Use the [evaluation guide](evaluating-skills.md) to test expected triggers, near misses and output quality. First-party skills include evaluation cases. The FDE pack is first-party. Third-party packs may use different layouts.

## Ask your coding agent

In a configured app, ask the agent to preview ADSK updates and show the diff. The Cursor `/sync-adsk` command can also guide the sync. Avoid copying skill trees by hand.

## Alternative installations

If you only want individual skills, run `npx skills add rhyanvargas/agentic-development-starter-kit` and later `npx skills update`. This skips ADSK profile management.

For script-based Cursor sync, keep a separate kit clone. Pull its latest changes, then run from the application root with the actual checkout path.

```sh
KIT=/path/to/agentic-development-starter-kit
"$KIT/scripts/sync-adsk.sh" adopter --from "$KIT" --dry-run
"$KIT/scripts/sync-adsk.sh" adopter --from "$KIT"
```
