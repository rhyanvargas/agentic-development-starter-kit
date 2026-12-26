---
description: "Exact build/test/lint/typecheck commands for this repo"
alwaysApply: true
---

# Project Commands (build/test/lint/typecheck)

This rule should list the **exact** commands the agent must use to verify work in this repo.

If this repo has no code/test tooling (docs-only), state that explicitly.

## Default (docs + sync + skill CI + create-adsk)

This repository is documentation/templates plus `scripts/sync-adsk.sh`, Tier 1 skill gates in `scripts/check-skills-ci.sh`, and the `create-adsk` workspace package under `packages/create-adsk`.

## Commands

```bash
# Smoke (sync script):  ./scripts/sync-adsk.sh self-check
# Kit symlinks:         ./scripts/sync-adsk.sh kit
# Dry-run kit:          ./scripts/sync-adsk.sh kit --dry-run
# Diagram SVG tests:    node --test tests/diagram-animation.test.mjs
# Include media tests (Python Playwright + FFmpeg + Chrome):
# DIAGRAM_CHROME="$(command -v google-chrome)" node --test tests/diagram-animation.test.mjs
# Design pack tests:   node --test tests/design-system.test.mjs
# Design plugin build: node scripts/build-design-system.mjs ../adsk-design
# Design skill checks: ./scripts/check-skills-ci.sh skills/reverse-design
# FDE pack tests:      node --test tests/fde.test.mjs
# FDE offline release: node scripts/build-fde.mjs <new-output-directory>
# Skill Tier 1 gates:   ./scripts/check-skills-ci.sh
# Skill Tier 1 fixtures:./scripts/check-skills-ci.sh --self-test
# Skill Tier 2 package: ./scripts/run-skill-evals-soft.sh [--all] [--skill NAME]
# Skill Tier 2 fixtures:./scripts/run-skill-evals-soft.sh --self-test
# Skill Tier 2 agent loop (Cursor): /run-skill-evals  # with/without; not a CI gate
# Dependency audit:     npm ci && npm audit --audit-level=high
# create-adsk snapshot: ./scripts/prepare-create-adsk-snapshot.sh
# create-adsk npm placeholder: ./scripts/npm-bootstrap-create-adsk-placeholder.sh
# Release preview:     pnpm release:dry (or npm run release:dry)
# Release tests:       node --test tests/release.test.mjs
# create-adsk npm tag:       ./scripts/tag-create-adsk-release.sh [--push]
# create-adsk npm verify:    ./scripts/verify-create-adsk-registry.sh [--npx]
# release-please refresh:    gh workflow run release-please.yml
# create-adsk test:     npm test -w create-adsk
# create-adsk build:    npm run build -w create-adsk
# create-adsk typecheck:npm run typecheck -w create-adsk
# Build:                npm run build -w create-adsk
# Knowledge Factory pilot: node --test --test-name-pattern="Knowledge Factory|discovery retrieval" tests/fde.test.mjs
# FDE check: node --test tests/fde.test.mjs && ./scripts/check-skills-ci.sh skills/fde-kit
# Test:                 ./scripts/sync-adsk.sh self-check && ./scripts/check-skills-ci.sh --self-test && ./scripts/run-skill-evals-soft.sh --self-test && npm test -w create-adsk
# Lint:                 n/a
# Typecheck:            npm run typecheck -w create-adsk
```

## Required environment (fill when applicable)

- `ENV_VAR_1`: description
- `ENV_VAR_2`: description
