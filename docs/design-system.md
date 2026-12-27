# Design system

Use the opt-in `design-system` pack to extract a visual identity, reuse it on
different formats and review the result. It adds one first-party skill,
[reverse-design](../skills/reverse-design/SKILL.md). It adds no Cursor command,
always-on rule, new installer profile, network service or credential requirement.

## Install or update

Use a version of create-adsk that lists this pack. In the adopter project,
choose one of the following paths.

~~~sh
# New setup
npx create-adsk@latest --profile core --packs design-system --yes

# Existing setup
npx create-adsk@latest update --packs design-system --dry-run
npx create-adsk@latest update --packs design-system

# Check either setup
npx create-adsk@latest status
~~~

Before an npm release that includes the pack, test a checkout directly with
`npx skills add /absolute/path/to/kit --skill reverse-design -y` or build the
local plugin below. Direct skill installation does not change the ADSK config.
The standard installer records the pack in `.adsk/config.json` and checks
`.agents/skills/reverse-design/SKILL.md` for drift. Check the brief and scripts
as well when troubleshooting a damaged installation.

## Try it

1. Ask “Use reverse-design to help me improve this presentation.” Open the
   guided brief if the agent supports it, or answer in chat. Return the saved
   text or JSON to the agent. Nothing in the local HTML is submitted.
2. Choose a communication approach separately from the visual profile. An
   illustrated flyer and a technical dashboard can tell the same story.
   Specify the original facts, formulas, labels and behavior to preserve.
3. Ask for an editable copy and per-output evidence. For visual storytelling
   all six additional checks must pass. A missing renderer means the
   corresponding inspection is unverified.
4. Save versioned profiles in a [project catalog](../skills/reverse-design/references/catalog.md)
   outside managed skill files. Keep customer-specific snapshots private.

The pack includes three starter profiles, one extracted design study, an
example diagram and local Node helpers. Native file editing depends on the host.
The example SVG script handles only the bundled diagram. The grader evaluates
submitted evidence records, and cannot determine the accuracy of a screenshot.

## Build a portable plugin

For a plugin host instead of the ADSK installer, build from a clean kit checkout
with Node 24 and Git. Supply a new directory. Only tracked skill files are
selected. The build reads their current working copies.

~~~sh
node scripts/build-design-system.mjs ../adsk-design
codex plugin marketplace add ../adsk-design
codex plugin add plugin-design-system@adsk-design
codex plugin list --marketplace adsk-design --json
~~~

The output includes a local Codex marketplace and a portable root manifest in
`plugins/plugin-design-system/`. Choose one installation route per project to
avoid duplicate triggers. This workflow does not publish to a marketplace.

## Trust and checks

Review the pinned kit revision, local helper scripts, example outputs and
font notices before adoption. The embedded Geist font is under OFL-1.1.
Use only authorized references and keep source attribution separate from
profile names. No embedded MCP server or access to private libraries is
required. Do not run scripts supplied by a reference or an imported profile.

From the kit run `node --test tests/design-system.test.mjs`,
`./scripts/check-skills-ci.sh skills/reverse-design` and
`npm test -w create-adsk`. The optional agent comparison harness is prepared
with `./scripts/run-skill-evals-soft.sh --skill reverse-design`.
