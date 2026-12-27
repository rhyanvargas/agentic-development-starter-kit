# Quality review · 2.2

These are proposed acceptance rules for this workflow. A numerical score records the checks satisfied. It is not a probability of correctness or a compliance certificate.

## Generator readiness

Score one point per completed step. Each needs an actual record, which can be a short note. All five are required before calling a candidate ready for evaluation. A draft can still be useful at a lower score if missing inputs are explicit.

| ID | One point requires | Example evidence |
| --- | --- | --- |
| G1 | A resolved communication approach, clear purpose, audience, action, scope and deliverables with important choices resolved | One-sentence brief plus disclosed defaults |
| G2 | Identified inputs and a baseline for protected facts, behavior and structure | File revision, slide count, data inventory, or source capture |
| G3 | A pinned profile or extraction source, content flow, applicable story plan, role mappings and documented exceptions | Catalog ID and version, font fallback, protected brand rules |
| G4 | A complete candidate for the requested medium with no unintended source edits | Editable copy, patch, rendered graphic or typed profile |
| G5 | Executed first-pass checks, evidence and known limitations | Before/after diff, render observations, build log or format checks |

## Profile naming check

For any generated or republished profile, G3 requires a visual name, matching slug and evidence for both traits. As part of C4 check references/naming.md against the actual profile. Record a blocker if a generated name contains a company, source brand or use case, or contradicts its evidence. Fix all occurrences and recheck the picker, generated brief and downloads. Third-party names in source attribution do not count as profile names.

## Communication review

Record communicationApproach on every result. Use communication.json for the corresponding acceptance test. Before scoring, compare the result against the actual brief and record a blocker for a mismatch. Capture and comparison can preserve the source and report narrative gaps without adding a new story. Missing or delegated selections are incomplete, not final scores.

Use story-review-template.json for visual_storytelling. V1 through V6 in communication.json are mandatory evidence checks in addition to the 100-point rubric. They add no points. Each must state where to look, what should be understood and what was observed. Any failed V check blocks approval regardless of the score. Missing checks or unverified results prevent a pass. Blank evidence makes a submission invalid. A completed story plan alone is insufficient. Use review-template.json for all other approaches. Earlier review records need their actual approach added before grading.

## Evaluator procedure

Use an independent review pass. Read the brief and actual artifacts before looking at the generator’s account. When a different reviewer is unavailable identify the review as self-review. Independently recompute at least one important measurement, protected value and medium-specific check. Include evidence sufficient for a reviewer to repeat each finding.

Score each output separately. Use rubric.json for exact wording and review-template.json for results. Each category contains four checks worth five points apiece. Use pass, fail or unverified. Only a demonstrated pass earns five. An unverified item earns zero and prevents passing. If a check refers to an absent feature, test its closest equivalent. For example, a static diagram uses a readable text equivalent instead of keyboard navigation. For a token file test alias integrity and representative roles in a small render. Do not award automatic credit or silently remove checks.

| Category | Checks in order | Points |
| --- | --- | ---: |
| A · Brief | Purpose, correct scope, requested formats, completeness | 20 |
| B · Accuracy | Facts and relationships, protected properties, grounded claims, before/after comparison | 20 |
| C · Fidelity | Color roles, type, layout and geometry, visual language | 20 |
| D · Usability | Contrast, visible content, reading order, medium-specific access | 20 |
| E · Delivery | Opens or runs, structural integrity, rendered verification, handoff | 20 |

**Decision order**

1. **BLOCKED** if there is a recorded blocker or any critical failure. Critical checks are A2, A3, A4, B1, B2, B3, D1, D2, E1 and E3. Always record serious defects as blockers, including an unapproved edit, a broken interaction, changed totals, a reversed arrow, invented evidence, or a deliverable the user cannot use.
2. **UNVERIFIED** if any required test is still unverified and there is no known blocker. State exactly which inspection is missing. Lack of an editor or renderer never earns a pass.
3. **REVISE** if total is below 90/100 or any category is below 15/20.
4. **PASS** otherwise. List remaining minor defects even on a pass. A bundle can pass only if every requested deliverable passes. Never average a failed output into a passing bundle.

Each result needs an artifact name, revision, profile, reviewer, exact location or test, expected outcome and observed result. Mark an unavailable test with a reason. Optional command from the package root after filling the template is `node scripts/grade.mjs review.json`. Exit codes are 0 for pass, 1 for other decisions and 2 for malformed records. The script calculates from reviewer-supplied findings. It cannot inspect files, authenticate evidence or judge a design.

**Repair loop.** Record the defect, evidence, severity, responsible change and retest. Create a new revision. Run affected tests and all protection checks again. Carry forward only still-valid evidence. Repeat until passed or explain the unresolved blocker. Never revise a target solely to make the score higher at the expense of the brief.

**Worked decision.** A deck with a changed budget figure fails B1. Even if every other check passes, 95/100 is BLOCKED. Restore the figure from the source, compare the rendered slide and editable source, then evaluate the revised deck again.

For a completed record see examples/brief.md and examples/review.json. Run `node scripts/test.mjs` from the package root for synthetic grading tests and checks of the bundled profile colors and SVG relationships. The test harness does not assess new deliverables.
