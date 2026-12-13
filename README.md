# Agentic Development Starter Kit (ADSK)

Give your coding agent a repeatable way to turn a feature request into a spec, an implementation plan and a reviewed change. ADSK installs skills in your project, adds optional Cursor commands and saves the team's choices in `.adsk/config.json`.

[![npm](https://img.shields.io/npm/v/create-adsk.svg)](https://www.npmjs.com/package/create-adsk)
[![CI](https://github.com/rhyanvargas/agentic-development-starter-kit/actions/workflows/skills-ci.yml/badge.svg?branch=main)](https://github.com/rhyanvargas/agentic-development-starter-kit/actions/workflows/skills-ci.yml)

## Start in an existing project

From your application root, with Node.js 22.12.0+, npm and Git installed, run the installer on a clean branch.

```sh
npx create-adsk@latest
```

Choose **core** for your first feature. Skip optional packs until you need them. Review the files under `.agents/skills/`, `.cursor/` and `.adsk/` before committing.

In Cursor, try `/draft-spec "Let users export filtered results as CSV"`. In another agent that supports skills, ask it to use `spec-driven-workflow` to draft the same spec. Check the acceptance criteria and edge cases before planning implementation.

## Choose a profile

| Profile | Use it when |
| --- | --- |
| `core` | You want spec-driven delivery with Cursor commands. |
| `delivery` | You also need architecture, DevOps and release planning. |
| `maintainer` | You write skills and documentation or maintain shared rules. |
| `skills-only` | You want first-party skills without Cursor files. |

Optional packs cover [customer delivery and evidence (FDE)](docs/fde.md), [product discovery](docs/product-value-loop.md) and [testing and debugging](docs/engineering-methods.md).

## Update an existing installation

```sh
npx create-adsk@latest update --dry-run
npx create-adsk@latest update
npx create-adsk@latest status
```

To add FDE to a saved profile, include `--packs fde` on both update commands. Review the diff before committing. Keep [organization policies](docs/customizing-org-rules.md) in separate `org-*` rule folders.

## Find the right guide

- **Using ADSK** - [Installation, updates and troubleshooting](docs/using-adsk.md) · [Profiles and packs](docs/product/profiles-and-packs.md)
- **Leading a team** - [Adoption guide](docs/product/for-eng-leads.md) · [Evaluate skills](docs/evaluating-skills.md)
- **Maintaining this repository** - [Contribute](CONTRIBUTING.md) · [Sync the kit](docs/upgrading.md) · [Release to npm](docs/RELEASE.md)

[Repository license](LICENSE)
