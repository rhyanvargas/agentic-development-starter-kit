# Pilot ADSK with one team

Choose a repository where the team frequently revisits unclear requirements, repeats review feedback or loses handoff details. If the team only needs a single skill, use the [individual installation path](../using-adsk.md#alternative-installations).

## Before the pilot

1. Pick a recent comparable change. Record how long it took to agree on scope, how often review reopened and which evidence was missing.
2. Assign an engineer to run the pilot and a reviewer to judge the result. Agree on the improvement that would justify wider adoption.
3. Choose the smallest [profile and pack combination](profiles-and-packs.md) that covers the work. Review [third-party skills](../lifecycle-coverage.md#trust-criteria) and [human approval points](agent-autonomy.md).
4. [Install on a branch](../using-adsk.md). Review the saved profile and file changes together. Keep [team rules](../customizing-org-rules.md) separate from kit defaults.

## Run one change

For example, a support team wants fewer manual CSV exports. Ask the engineer to draft a spec for a self-service export. Have the reviewer check who may export which fields, how filters apply and what happens when there are no results.

| Stage | Evidence for the reviewer |
| --- | --- |
| Scope | User need, acceptance criteria and exclusions |
| Plan | Affected systems, risks and rollback steps |
| Implement | Small diff and tests for the agreed cases |
| Verify | Test results and a comparison with the original process |
| Handoff | Owner, open risks and date for measuring the outcome |

For customer engagements, use the [FDE record](../fde.md) to distinguish a successful demo from a measured improvement.

## Decide whether to expand

Compare the pilot with the baseline. Record time to first usable spec, review rework and missing evidence. Ask a second engineer to repeat the setup using the committed configuration.

- **Expand** when setup is repeatable and the agreed outcome improves without weakening review.
- **Adjust** when a rule or pack creates unnecessary work. Change one variable and repeat.
- **Stop** when the workflow adds overhead without a measurable benefit. Revert the adoption change after preserving project-owned evidence.

Treat an initial result as a pilot observation. Check it across more changes before attributing team-wide improvements to ADSK.
