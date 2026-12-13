# Sync the kit source

For updates inside an application, follow [Update a saved profile](using-adsk.md#2-update-a-saved-profile).

## Kit maintainers

Work from the repository root. Edit first-party skills under `skills/<name>/` and keep Cursor commands thin. See [skill authoring](skill-authoring.md) for validation and evaluation requirements.

1. After adding or removing a skill, run `./scripts/sync-adsk.sh kit` to refresh discovery links.
2. Run `./scripts/sync-adsk.sh self-check`. Entries in `.agents/skills/` and `.cursor/skills/` must be symlinks to the source. Keep upstream installs and `skills-lock.json` out of the kit.
3. For profile, command or stock rule changes, run `npm run snapshot:create-adsk` and inspect the package snapshot diff.
4. Follow [contribution checks](../CONTRIBUTING.md) and open a PR. Use the [release guide](RELEASE.md) when the changes should reach npm.
