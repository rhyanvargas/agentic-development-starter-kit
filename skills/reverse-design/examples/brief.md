# Worked example · Restyle an editable diagram

**Request.** “Make this request review diagram easier to use in a leadership briefing. Use White Canvas with Teal Accents. Keep the wording and arrows.”

**Generator handoff.** The input is intake-original.svg. The intended audience is leadership reviewing the request process on screen. The deliverable is an editable SVG at 780 by 232. All five readiness checks have a record.

| Check | Evidence |
| --- | --- |
| G1 | The request specifies the audience, medium and protected wording and relationships. |
| G2 | The original SVG has three nodes, two directed edges and seven visible text elements. |
| G3 | White Canvas with Teal Accents 1.0 maps neutral panels, navy type, teal counters and 2px corners. Keep existing type sizes, positions and a 2px stroke for this fixed illustration. |
| G4 | white-canvas-with-teal-accents.svg revision 1 is a new file. Only the internal style element differs. |
| G5 | The markup comparison and palette checks are repeatable with node scripts/test.mjs. The rendered SVG was inspected at its specified size in Chromium. |

**Review.** See review.json for the 20 findings. From the extracted package root run `node scripts/grade.mjs examples/review.json`. This is a single-agent review of this particular graphic. Print, unrelated file formats and other dimensions were outside its scope. A different agent should inspect its own deliverable before recording findings.

**Negative test.** In a copy of review.json, set B1 to fail and describe a reversed arrow in the evidence field. Grading will return BLOCKED at 95/100. The synthetic tests in scripts/test.mjs also cover this decision.

The examples in the other two profiles use the same underlying diagram. The demo script changes only this bundled example. Use appropriate tools to edit real project files.
