# Source analysis

## Extract

1. **Verify the source.** Record URL or filename, page identity, date, viewport, device pixel ratio, theme, font loading and capture method. If the content is blocked or shows an error, request a screenshot or accessible export. Never profile the error screen as the target.
2. **Inspect visually first.** Describe the reading order, dominant silhouette, text-to-art relationship, whitespace, repeated motif and purpose of each section. Identify three rules that would still distinguish the page in grayscale. Mark interpretation explicitly.
3. **Collect evidence.** When possible inspect the rendered DOM, authored CSS, custom properties, pseudo-elements, SVG and computed styles after fonts settle. Sample a compact phone, tablet and desktop, plus both sides of meaningful breakpoints. Suggested starting widths are 390, 768 and 1440 CSS px. Record representative selectors, measurements, state and source for claims. Resolve overrides and inheritance. Keep declared values beside computed values when they differ.
4. **Work within the available evidence.** With only screenshots, sample interiors away from antialiasing, normalize for known device scale and label colors and geometry estimated. If scale is unknown give image pixels or ratios. Leave hidden states, typeface identity, timing and breakpoints unknown unless supported. With text only, describe structure and ask for visual input before assigning values.
5. **Model the system.** Separate primitive values, semantic roles and component aliases. Preserve alpha, variable weights, tracking, irregular spacing, hard shadows and inflection points. Keep observed exceptions. Treat a one-off value as local unless its reuse is supported. For illustrations record composition, fill, stroke, pattern, label scale and mobile changes. Explain which relationships to keep and which brand elements to replace.
6. **Describe behavior.** Record only supported states, including hover, focus-visible, active, disabled, open and reduced motion where present. Capture duration, curve, property and end state. Explain keyboard and touch alternatives. Flag inaccessible pairings or motion separately and give a proposed fix without overwriting observed values.
7. **Test transfer.** Create an original specimen with different copy, one main action and a representative content component. Use the reference's visual rules and original assets. Compare alignment, hierarchy, line wrapping, density, silhouette, states and reflow at the measured widths. Record what was tested, what changed and what remains unknown.

## Output contract

Read references/naming.md. Name the profile after two visible traits and derive the folder ID from that name. Retain source attribution separately. Adapt the file list to the requested scope.

| File | Minimum content |
| --- | --- |
| style-guide.md | Scope, evidence key, design intent, color roles, typography, layout, illustration, motion, component recipes, accessibility and adaptation rules |
| {visual-id}.tokens.json | Typed DTCG tokens with descriptions and aliases |
| tokens.css | Resolved or linked CSS custom properties, with a stable prefix |
| recipes.css | Component states, fluid rules, media queries and reduced motion for web targets |
| evidence.json | Source, method, sampled widths, selectors or image regions, observations, estimates and gaps |
| specimen.html | Original, responsive visual example when HTML output is supported |

Use the DTCG [format](https://www.designtokens.org/tr/2025.10/format/) and [color](https://www.designtokens.org/tr/2025.10/color/) reports. Give every leaf a valid $type and $value. Use sRGB components in the range 0 to 1 with alpha, dimensions in px or rem, explicit duration units and references such as {base.color.ink}. Keep CSS expressions, media queries and em tracking in recipes. Export sampled typography as px dimensions with the viewport recorded. Do not put arbitrary CSS strings into dimension tokens.

Use these evidence labels consistently across outputs.

- **Observed** means read from a source or directly measured. Include where and under what conditions.
- **Estimated** means inferred from incomplete evidence. Include a range or uncertainty and how to verify.
- **Interpretation** means an inferred role, grouping or visual rule.
- **Proposed** means a deliberate addition or correction.
- **Unknown** means the source did not establish the value. Omit unresolved token leaves.

## Review before delivery

- Parse JSON, check names, resolve aliases, detect cycles, verify types and units, and compare CSS with the resolved values. Verify representative components actually use the tokens.
- Check normal text contrast against 4.5:1 and large text against 3:1. Evaluate interactive boundaries and focus against adjacent colors. Composite transparency before comparing. Check zoom, keyboard access, overflow and reduced motion when tooling permits. Avoid claiming a complete accessibility audit.
- State which details could change the result, including missing fonts or art, untested states and unsampled pages. Supply a short prompt for another agent and a compact list of files. Do not report checks you could not run.

## Included example

For the Cream Paper with Ink Illustrations profile read references/cream-paper-with-ink-illustrations/style-guide.md. Use cream-paper-with-ink-illustrations.tokens.json, tokens.css, recipes.css and evidence.json in that directory as needed. The independent HTML guide is the visual specimen. The optional Node script scripts/build.mjs compiles this example's token subset with a kf prefix. Run it without arguments from the package root to rebuild, or use --check to check drift. For other profiles choose a new prefix and a compiler that supports their token types. The workflow works without Node or a specific agent framework.

## Capture the approach separately

Record the observed communication approach, the path through the material, the focal subject, what becomes clearer and how the visual supports that change. Identify the evidence location. One screenshot cannot establish hidden interactions or ordering across several screens. Mark those unknown. Do not bake the narrative into a reusable color or typography profile. Ask for the target approach if it is unclear when transferring the design.
