# Profile selection and application

Use references/profiles.json as the bundled index. Paths in it are relative to references. The preview object is a compact rendering palette, not a replacement for the profile guide and tokens. Cream Paper with Ink Illustrations is derived from one homepage. White Canvas with Teal Accents and Navy Panels with Cyan Accents are original starters. Their rules for other media are proposed adaptations.

## Resolve the choice

1. Check the explicit selection, then a profile already named in the project or brief. If more than one matches, show distinguishing names, versions and sources. Never silently choose a similarly named profile.
2. For a delegated choice, prefer an existing mandatory brand. Otherwise use White Canvas with Teal Accents for reading, print and decisions, Cream Paper with Ink Illustrations for teaching and explaining workflows, Navy Panels with Cyan Accents for screen-based technical demos. Audience and contrast outweigh decorative preferences.
3. For an imported visual, extract only supported attributes and label uncertainty. Follow references/naming.md. Record surface, detail and visualEvidence with each entry. For a new profile create a separate folder with a stable lowercase ID, guide, typed tokens and evidence. Register its ID, name, version, origin, fit, paths, preview roles, font, radius and shadowOffset in a writable project copy of the catalog. Use a new version when changing a named profile. Do not overwrite the supplied profile. For the offline builder use “My own reference” and provide the profile or its ID. Its built-in preview list is a snapshot.
4. Pin the ID and version in the brief. Build a mapping of existing role, new role, native property, protected exception and test. Shared roles cover canvas, surface, text, secondary, accent, onAccent, line and shadow. For Cream Paper with Ink Illustrations use paper, card, ink, muted, yellow, ink, ink and shadow respectively. Carry the four original flow colors separately for diagrams. Honor established data semantics such as red for errors.
5. Apply only within scope. Change shared theme definitions for a system-wide update. For one asset, scope overrides locally. Record the original theme or revision for rollback. Resolve conflicts with required brand or accessibility rules explicitly.

## Adapt to the medium

The following are starting points for implementation. Verify readability at the real viewing size. Avoid copying website pixel values into slides or print.

| Target | What to change | What to preserve and how to verify |
| --- | --- | --- |
| Web application | Map roles to existing theme variables, component variants, spacing, focus and state styles. Use scoped selectors for a page. | Compare routes, behavior, data, forms, loading and error states. Build and run relevant tests. Inspect compact, tablet and desktop renders, zoom, keyboard, reduced motion and both sides of changed breakpoints. |
| Presentation | Use master, theme and layouts for a deck-wide change. Set title, body, table and chart styles. Start at 32 to 40pt titles and 20 to 24pt body for projection, then adjust to viewing distance. | Compare slide order, values, notes, links and editable charts. Render every slide and inspect edges, line breaks, overlap, figures and contrast. Preserve the original aspect ratio unless asked. |
| Document or PDF | Use named heading, paragraph, list, caption and table styles. Start print body near 11 to 12pt. Keep live text. Prefer the editable source for PDF work. | Compare text, links, tables, footnotes, reading order and page breaks. Render every page. Disclose any reconstruction or unavailable source. A raster preview does not fulfill an editable request. |
| Spreadsheet | Change theme, cell styles and chart presentation. Use consistent alignment and reserve accent for important inputs or totals. | Compare formulas, typed values, references, number formats, dates and units, validation, protected ranges, hidden sheets and filters. Recalculate when available and compare totals. Inspect visible and print views. |
| Diagram | Map roles to node types, connectors, arrowheads, group boundaries, legend and labels. Prefer editable SVG or the source diagram format. | Compare node IDs, labels, edge endpoints, direction, multiplicity and group membership. Render at actual size. Check collisions, clipping, color-independent paths and a text equivalent. |
| Visual or image | Use the agreed canvas, hierarchy, palette, original illustration and safe margins. Retain a layered or vector source when requested. | Verify exact copy, data, aspect ratio, export dimensions, cropping, small-size legibility and alt text. Use deterministic drawing for precise data and labeled diagrams. |
| Design profile | Capture hierarchy, aliases, components and evidence separately from adaptations. | Parse JSON and check types, references, cycles and sample resolved values. Inspect a representative rendering and compare against available evidence. Do not assert unsupported states. |
| Comparison report | State the baseline and compare matched elements, sizes and states. | Recheck key differences against both sources. Quote locations and expected versus observed values. Separate suggestions from findings. |

## Minimum checks

Keep source measurements intact. For adaptations test actual foreground and background pairs, with alpha composited first. Aim for at least 4.5:1 for normal text, 3:1 for large text and 3:1 for meaningful interface boundaries and graphics. Verify with non-color cues. These checks alone cannot certify accessibility.

If the host cannot open, edit or render the requested format, name the missing capability. Provide a useful mapping or editable alternative where possible, mark the original target unverified or blocked and explain the remaining step. An instruction file does not supply file converters.

## Reproducible example

From the extracted package root run `node scripts/restyle-demo.mjs white-canvas-with-teal-accents example.svg`. The script applies the selected palette and geometry to the included intake diagram and creates a new SVG. Try cream-paper-with-ink-illustrations or navy-panels-with-cyan-accents with another filename. The script is limited to the bundled example. It does not accept arbitrary user files. See examples for the before and after and an independent check of preserved relationships.

## Communication across media

For each output map the selected approach to its native reading path. See visual-storytelling.md for examples spanning eight formats including flyers, posters and individual UI elements. For print verify at actual size and without motion. Use one headline, a focal relationship and a readable conclusion on a flyer. Keep primary tasks accessible on a live interface. Use the medium’s native editor and compare the result with its own brief.
