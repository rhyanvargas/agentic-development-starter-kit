# Choose a profile and optional packs

A **profile** sets the team's default skills and Cursor integration. A **pack** adds a workflow for a specific need. Choose one profile and start with packs off.

## Pick a starting point

| Need | Profile | Cursor integration |
| --- | --- | --- |
| Write specs, plan changes and review results | `core` | Commands |
| Add architecture, DevOps and releases | `delivery` | Commands |
| Also maintain skills, docs and supply-chain checks | `maintainer` | Commands and stock rules |
| Use first-party skills without writing Cursor files | `skills-only` | None |

## Add only what the work requires

| Trigger | Pack | Source |
| --- | --- | --- |
| A project needs consistent visuals across formats | [design-system](../design-system.md) | ADSK |
| A customer pilot needs decisions, evidence and handoff | [fde](../fde.md) | ADSK |
| The team needs interviews, research and prioritization | [product-value-loop](../product-value-loop.md) | Third-party |
| A change needs test-driven development or systematic debugging | [engineering-methods](../engineering-methods.md) | Third-party |

For example, keep `core` when piloting a small feature and add `fde` to record customer outcomes. Choose `delivery` if you also need architecture and deployment planning.

[Install a profile](../using-adsk.md#1-install-a-profile) or [add a pack to an existing project](../using-adsk.md#2-update-a-saved-profile). Check `optionalPacks` in `.adsk/config.json` after updating. Review [third-party sources and exclusions](../../recommended-skills.json) before team use.

For exact membership, see [profiles.json](../../profiles.json). For changes to the model, see the [CLI contract](create-adsk.md).
