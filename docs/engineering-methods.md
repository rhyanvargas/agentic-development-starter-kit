# Engineering methods

Add the `engineering-methods` pack when an approved spec needs a more detailed plan, a failing test or a repeatable debugging process. The pack uses a subset of Superpowers skills within the existing ADSK workflow.

## Skills in this pack

| Skill | Role in ADSK flow |
|-------|-------------------|
| `writing-plans` | Granular task style under `/plan-impl` (after spec is solid) |
| `test-driven-development` | Red→green→refactor during `/implement-spec` |
| `systematic-debugging` | Root-cause loops when verify fails or behavior is wrong |

Upstream source: [`obra/superpowers`](https://github.com/obra/superpowers). Full Superpowers (brainstorming, code-review, …) remains listed under `recommended` if you want the wider tree; this pack is the **team-default subset**.

## Stage map (orchestration)

```text
/draft-spec  →  /plan-impl (+ writing-plans)  →  /implement-spec (+ TDD)
                                                      ↓ fail?
                                            systematic-debugging
                                                      ↓
                                                 /review
```

| Stage | ADSK entrypoint | Pack skill |
|-------|-----------------|------------|
| Specify | `/draft-spec` | — (first-party `spec-driven-workflow`) |
| Plan | `/plan-impl` | Prefer `writing-plans` for bite-sized tasks once the living spec is accepted |
| Implement | `/implement-spec` | `test-driven-development` before production code |
| Unstick | during implement / verify | `systematic-debugging` before guessing fixes |
| Review | `/review` | ADSK review against spec (optional: upstream code-review skills outside this pack) |

## Exclusions

Do **not** add overlapping SDD / “spec-driven” packs that replace ADSK `spec-driven-workflow` — see `do_not_add.overlapping-sdd` in [`recommended-skills.json`](../recommended-skills.json). That includes Matt Pocock `to-prd` / `to-spec` / `to-tickets` (`to-prd` was renamed to `to-spec`; skills.sh may still show the old name), Addy Osmani SDD, Warp SDD, and `create-specification`.

Do **not** ship the mattpocock suite (`setup` → `to-spec` → `to-tickets` → `implement`) as an ADSK optional pack — it is a competing spine with issue-tracker coupling. Personal install is fine; team ADSK adoption stays on first-party SDD + this pack.

Do **not** treat this pack as a skills.sh Testing topic clone. It is a **versioned team contract** wired to ADSK commands.

HITL vs AFK (when background agents are OK): [product/agent-autonomy.md](product/agent-autonomy.md) — docs only; no AFK skill in this pack.

## PRD vs engineering spec

| Need | Use |
|------|-----|
| Discover problems, prioritize, outcome roadmap | [`product-value-loop`](product-value-loop.md) |
| Executable engineering requirements + plan/implement/review | First-party `spec-driven-workflow` |
| Bite-sized TDD plans after the living spec is accepted | This pack (`writing-plans`) |

`to-prd` / `to-spec` synthesize chat into tracker tickets — that is **not** continuous-discovery product PRD work.

## Install

For a new project, select `engineering-methods` during [profile installation](using-adsk.md#1-install-a-profile). For an existing ADSK project, preview the addition from your app root.

```sh
npx create-adsk@latest update --packs engineering-methods --dry-run
npx create-adsk@latest update --packs engineering-methods
npx create-adsk@latest status
```

Review [upstream sources and exclusions](../recommended-skills.json) and the resulting diff before committing.

## Done when

- `/implement-spec` runs with a failing test first for behavioral changes  
- Plan tasks are small enough to verify independently  
- Debug sessions follow systematic-debugging before shotgun fixes  
- `.adsk/config.json` lists `engineering-methods` under `optionalPacks` when adopted via create-adsk  

## Related

- [product-value-loop.md](product-value-loop.md) — product discovery pack (orthogonal)  
- [product/for-eng-leads.md](product/for-eng-leads.md) — team adoption pitch  
- [using-adsk.md](using-adsk.md) — adopter install  
