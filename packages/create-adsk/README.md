# create-adsk

Install the Agentic Development Starter Kit in an existing project. Use Node.js 22.12.0+, npm and Git. Run from the app root on a clean branch.

```sh
npx create-adsk@latest
```

Choose `core` for spec-driven development, `delivery` for architecture and release planning, `maintainer` for authoring tools and shared rules, or `skills-only` to skip Cursor files. Review the new skills and commit the saved profile in `.adsk/config.json` with the project changes.

For a new non-interactive setup with the optional customer delivery workflow, run this instead of the interactive installer.

```sh
npx create-adsk@latest --profile delivery --packs fde --yes
```

## Update a saved profile

```sh
npx create-adsk@latest update --dry-run
npx create-adsk@latest update
npx create-adsk@latest status
```

To add a pack, append `--packs fde` to both update commands. Run `npx create-adsk@latest overlaps` to investigate conflicts. Keep company rules in `.cursor/rules/org-*/`. Use `--force-rules` only to deliberately reset stock rules.

[Installation guide](https://github.com/rhyanvargas/agentic-development-starter-kit/blob/main/docs/using-adsk.md) · [Design system](https://github.com/rhyanvargas/agentic-development-starter-kit/blob/main/docs/design-system.md) · [FDE walkthrough](https://github.com/rhyanvargas/agentic-development-starter-kit/blob/main/docs/fde.md) · [Source and issues](https://github.com/rhyanvargas/agentic-development-starter-kit)
