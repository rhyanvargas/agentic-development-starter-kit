# Visual profile naming

Apply this rule whenever a profile is generated, registered, imported, duplicated, merged, revised or recommended under a new name. Preserve an external source file as received. Assign its catalog entry a visual name. Keep official brand names, company identifiers, URLs and citations in source metadata or evidence. Preserve required brand content inside the actual deliverable.

## Name the visible characteristics

1. Choose a visible base such as the dominant canvas, material or panel color. Choose a distinguishing feature such as illustration, typography, outlines, contrast, geometry, texture or accent color. Use two supported traits. If only one is known, keep the profile provisional and request enough evidence to finish it.
2. Write **[Surface] with [Distinctive Feature]**. Use title case except for “with”. Limit each side to one to four words. Describe a visual treatment even if the material is simulated. Favor concise, concrete names a reader could match to a swatch or thumbnail.
3. Keep audiences, media, job types, companies, products, creators, domains and subjective praise out of the name and ID. Put intended uses in fit. Keep visual evidence in the profile record. If a logo is the only clue, ask for another example.
4. Use a lowercase hyphenated slug of the name as the canonical ID. Use it consistently in catalog entries, folder and token paths, examples, download names, generated briefs and reports. Retain the source only for traceability. Do not change external branding, older reports or upstream files.
5. Resolve collisions by reusing the existing ID for the same treatment or choosing a different visible distinguishing trait for a different treatment. Version revisions separately. Before release, compare the two descriptors against the actual source, check for brand leakage, and verify the mapped files and picker. Reject a failing name during generation and review.

Example: a pale gray canvas with strong black borders becomes **Light Gray Canvas with Black Outlines**. A descriptor such as “Board Report” belongs in fit.

## Optional helper

From the package root run `node scripts/profile-name.mjs "Light Gray Canvas" "Black Outlines" "Example Company"`. Supply any other known source names as additional arguments. This checks format, several unsuitable terms, supplied names and collisions against the bundled catalog. It cannot recognize every brand or verify visual truth. Review the source visually as well. When no runtime is available, apply the same rule manually.
