## 0.6.0

- Add the optional `design-system` pack for guided design briefs, reusable visual profiles, design tokens and cross-format reviews. Select it during setup or run `npx create-adsk@latest update --packs design-system` in an existing project. Existing defaults are unchanged.
- Refresh the bundled kit snapshot and command reference. The optional FDE workflow now supports audience-specific evidence review and withdrawal.

## 0.5.0

- Compatibility change: the installer now declares Node.js 22.12.0 or newer to match Commander 15. Upgrade Node before updating the CLI.
- Refresh the bundled project command reference and simplify installation and update instructions.
- The optional FDE skill now includes its complete pilot runbook. Skills are retrieved separately from GitHub. Refresh existing installations with `npx create-adsk@latest update`.
