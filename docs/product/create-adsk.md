# create-adsk product contract

The [CLI](../../packages/create-adsk/) applies a shared workflow to an existing repository. It delegates skill installation to the skills CLI and manages profile selection, optional Cursor files and saved configuration.

## Behavior to preserve

1. Offer one [profile](profiles-and-packs.md) and opt-in packs. Keep arbitrary skill discovery and global search in the skills CLI.
2. Read defaults from [profiles.json](../../profiles.json). Resolve pack entry IDs through [recommended-skills.json](../../recommended-skills.json). Keep packs off by default.
   The [design-system pack](../design-system.md) adds reverse-design only when selected and leaves profile defaults unchanged.
3. Use the bundled snapshot for Cursor files. Respect the selected profile. With `skills-only`, leave Cursor files untouched.
4. Save the profile, scope, kit reference, integration modes and selected pack IDs in `.adsk/config.json`. Preserve existing selections when adding packs.
5. Support preview, update, status and overlap inspection. Protect project-owned rules and provide [recovery guidance](../using-adsk.md#3-investigate-conflicts).
6. Keep the [script-based path](../using-adsk.md#alternative-installations) available. Maintainer symlink sync belongs in the [kit workflow](../upgrading.md).

## Review a proposed change

- For a new pack, document its use case, membership, trust review, exclusions, command or rule changes and a short playbook. Cover fresh adoption and updates in tests.
- For changes to behavior, update the [living spec](../../.cursor/docs/specs/create-adsk.md), registries, installer snapshot, tests and affected guides together.
- Verify that an adopter can reach a first spec without cloning the kit. Target under two minutes in a fresh app and record any setup delays.
