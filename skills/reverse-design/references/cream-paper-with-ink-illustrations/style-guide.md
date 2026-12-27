# Cream Paper with Ink Illustrations | Design guide

Independent homepage analysis · 24 December 2026 · [Source](https://theknowledgefactory.io/) · Profile 1.0

## Design intent

Think of a printed field guide for an invisible system. A large statement gives the reader a reason to care. One drawing shows how the system works. Each subsequent panel explains one consequence. The page earns its length by returning to the same visual model.

**Keep the relationship between copy and drawing.** On the homepage, the waterline separates visible tools from underlying knowledge. The slope reserves room for the headline. Small scenes in the cards explain the argument using the same characters, colors and environment. The strongest transferable rule is to give every major drawing an explanatory job.

**For a new project**, write a one-sentence claim, name the moving parts, then sketch an original scene that makes their relationship obvious. For example, a case intake service could use a document moving from an inbox through review to a filed decision. Carry that document into the examples and section dividers. Replace the site's branding, characters, text and artwork. Keep a text equivalent for the diagram.

## Evidence key

- **Observed** means a declared value in the site's public HTML, SVG or CSS, or a box measured from that capture in Chromium. All measurements below use CSS px unless specified.
- **Interpretation** covers the design intent, token names, component abstractions and advice for new work. This profile is independent of the publisher.
- **Adaptation** covers the original examples, portable CSS and accessibility recommendations. The source has no verified dark mode or full form library in this sample. Leave them unspecified until needed.

## 01 · Color and hierarchy

| Token suffix under base.color | Value | Observed use |
| --- | --- | --- |
| paper / ink | #F3F0E6 / #171713 | Canvas, text, outlines, reversed actions |
| card / ice-tint | #FFFDF8 / #F7F5F0 | Raised content, inset illustration |
| plate / paper-deep | #EEEBE4 / #E9E5D8 | Resource band, deeper neutral |
| shadow / line | #E8E4D9 / #1717132E | Solid panel offset, translucent divider |
| lead / copy / muted | #3A3934 / #4A4943 / #62615A | Hero, card and supporting text |
| yellow / focus | #F3C842 / #9E7000 | Action shadow and emphasized surface, focus outline |
| feed / read | #956D00 / #2F7F8F | Incoming content, retrieved context |
| run / learn | #BA5738 / #6E4FA3 | Execution, feedback |
| water / depth | #86C8D4 / #6CB3C3 | Flat water bands in the wide SVG |
| lavender / peach / sky | #DCCDEE / #F4C9B6 / #BFE3EA | Overlapping document fills |
| blue / white | #9AD3DD / #FFFFFF | Declared blue variable, badge text |
| fine / chip / wash | #17171324 / #17171366 / #1717130D | Inset border, resource outline, legend hover |

Eight-digit values use RGBA hex. Preserve the alpha, including when moving a divider to another surface. Yellow points to the main action or a foundational block. Keep flowing information in the four labeled hues. A white background, diffuse drop shadows and generic gradients would erase the page's paper-and-ink character.

**Contrast checks.** Ink on paper measures 15.76:1, muted on paper 5.45:1, card copy on card 8.88:1 and ink on yellow 11.26:1. White numerals on the four flow colors measure 4.70, 4.61, 4.66 and 6.34 to 1. For normal text on paper, feed, read and run reach only 4.12, 4.04 and 4.08 to 1 respectively when truncated to hundredths. Use ink for those labels and pair the color with a number and line pattern. Use a dark focus outline against yellow where the original ochre would fall below 3:1. These are pair checks, not a full accessibility audit.

## 02 · Typography

Geist variable sans, weights 100 to 900. The homepage also declares Geist Mono, but the visible numbered card badges resolve to Geist. Use Arial, Helvetica and sans-serif as fallbacks. Load a variable font to preserve intermediate weights. The browser guide embeds the Latin subset. For multilingual work load the appropriate additional glyphs.

| Role | Size | Weight | Line height | Tracking |
| --- | --- | ---: | ---: | ---: |
| Hero from 1100 | 5.28cqw | 800 | 1.21 | -0.035em |
| Hero through 1099 | clamp(36px, 7.4vw, 60px) | 760 | 0.98 | -0.055em |
| Lead from 1100 | 1.9cqw | 400 | 1.5 | -0.012em |
| Lead through 1099 | clamp(16px, 1.6vw, 20px) | 400 | 1.45 | -0.012em |
| Section | clamp(32px, 2.6vw + 22px, 60px) | 780 | 1 | -0.045em |
| Card title | clamp(24px, 2.25vw, 31px), 27px through 760 | 740 | 1.08 | -0.035em |
| Question | clamp(24px, 2.25vw, 31px) | 700 | 1.08 | -0.03em |
| Card body | 15.5px | 400 | 1.5 | normal |
| Long description | 15px | 400 | 1.62 | normal |
| Eyebrow / flow name | 11px uppercase | 760 | 1.5 | 0.15em / 0.16em |
| Primary action | 15px through 680, clamp(16px, 1.3vw, 19px) through 1099, then clamp(14px, 1.3cqw, 18px) | 680 | 1.5 | -0.01em |

One cqw is 1% of the nearest eligible container's width. Set container-type to inline-size on the hero stage. The large layout deliberately resets the type scale. At 1024 the headline is 60px. At 1100 it is 54.7008px. Keep line breaks tied to the available drawing space. Avoid hard breaks that clip translated text.

## 03 · Composition and responsive rules

The page moves from a compact two-ended masthead to the illustrated argument, four-part legend, resource strip, six explained principles, setup steps, help, FAQ, and centered closing action. A small character standing on a horizontal rule links long sections. The recurring figure and waterline carry more identity than the card shape.

| Viewport | Shell | H1 | Lead | Section title | Card width | Legend columns |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 360 | 322 | 36 | 16 | 32 | 322 | 1 |
| 390 | 352 | 36 | 16 | 32.14 | 352 | 2 |
| 768 | 704 | 56.832 | 16 | 41.968 | 343 | 4 |
| 1024 | 960 | 60 | 16.384 | 48.624 | 469 | 4 |
| 1100 | 1036 | 54.7008 | 19.684 | 50.6 | 506 | 4 |
| 1440 | 1280 | 67.584 | 24.32 | 59.44 | 626 | 4 |

- **Shell.** Center at 1280 maximum, with 32 minimum side gutters or 19 through 680. Header padding is 22 top and 14 bottom, changing to 16 and 12 through 680. Use a 1px translucent lower rule.
- **Wide hero.** At 1100 and up, copy fills the upper left 58% of the stage, positioned 1.7cqw down. Leave 2.2cqw before the lead and 2.6cqw before the action. The wide SVG uses a 540 by 640.8 viewBox. Reserve space for the rising silhouette to its right.
- **Middle hero.** From 740 through 1099 center a balanced 13ch headline above the scene. Use a 32ch lead, 18px lead gap and 26px action gap. The source crops 58/540 of the wide art's left edge by expanding its width to 540/482 of the stage and shifting left by the excess.
- **Narrow hero.** Through 739 switch to a separately composed 375 by 1299 viewBox at min(100vw, 480px), centered on the viewport. The app labels regroup and the four-step foundation becomes two rows. Recompose small labels before scaling the whole picture down.
- **Rhythm.** Major section padding is clamp(88px, 10vw, 140px). The principles section uses that top value with clamp(60px, 6.5vw, 90px) below. Use clamp(26px, 3vw, 40px) between its heading and grid. Spacing is purpose-specific. Do not round 19, 22 or 26 to an 8px grid.
- **Independent thresholds.** Help stacks through 1199, setup through 1000, footer through 820, cards through 760. Legend columns change from four to two at 739 and one at 380. Setup steps turn vertical through 559. Card body expands under the badge through 420.

## 04 · Component recipes

**Primary action.** Inline flex, centered, gap 10, padding 15 by 22, radius 6, 1.5px ink border. Use paper on ink with a yellow 4px by 4px offset. Hover lifts both axes by 1px, swaps to ink on yellow and adds a 5px ink offset. Press moves both axes down by 2px with 1px ink offset. Focus is a 3px ochre outline with 4px separation. The secondary download action uses 13 by 18 padding and a 15px label. All shadows have zero blur and spread.

**Principle card.** Two equal columns with clamp(18px, 2.2vw, 28px) gaps. Card surface, 1.5px ink stroke, 6px radius and 6px by 7px neutral offset. At 1440 use 30px padding. At 390 use 22px top and 18px elsewhere. Place a 32px round counter in a 34px column with 14px gap. The six badge colors follow feed, read, run, learn, feed, read. Leave 13px between title and paragraph, then at least 18px before the bottom-aligned 16:10 drawing. Art has a 4px radius and fine border on desktop. Below 1100 extend it to both sides and the bottom of the panel. At 420 and below, the paragraph uses the full width with a 10px row gap.

**Diagram.** Use flat fills, fine ink contours, legible labels and arrowheads. The wide SVG uses 1.5 **SVG units** for flow strokes. Feed and learn use solid lines, read uses a 4.5 2.25 dash, run uses 0 3.375 with round caps. Retain a label and number for each. In a highlighted state unrelated paths fade to 22% opacity. Animated characters can reward exploration. Meaning must survive a static view.

**Resource strip.** Plate background, compact white-paper links with 1px translucent outline, 6px radius, 24px icon and 11px internal gap. Outer gap 14, reduced to 10 at 680. Pair horizontal motion with a pause control. The source uses a 95s linear cycle, stops on hover or focus and presents a scrollable static strip under reduced motion.

**Disclosure.** Center within 720px. Use native details and summary, 18px vertical padding, fine dividers, 20px label gap and a 30px round outlined plus. On opening, the circle fills yellow, rotates 180 degrees and the plus resolves to a minus. Keep a visible keyboard ring.

**Motion.** The action transform lasts 160ms with cubic-bezier(0.34, 1.56, 0.64, 1). Surface changes commonly use 200ms, disclosure rotation 250ms, path introduction 500ms and a highlight pulse 900ms. The character's 3.2s idle motion and reading rail are optional for a new project. Disable decorative loops and transitions with prefers-reduced-motion. Ensure the final state is readable without animation.

## 05 · Implementation and agent handoff

The token file follows the [DTCG 2025.10 format](https://www.designtokens.org/tr/2025.10/format/) and [color module](https://www.designtokens.org/tr/2025.10/color/). This is a community specification. Tokens use explicit types, sRGB objects, dimensions with units and aliases. The hierarchy is base values, role names and component decisions. For example, component.button.fill resolves through role.color.text to base.color.ink. Token group names are an interpretation of the site.

1. Import tokens.css before recipes.css. Load Geist variable via your font pipeline. Put the kf class on a wrapper and kf-shell on an inner container. Use kf-stage around the title and primary action.
2. Edit the JSON for palette and fixed values. From the package root run `node scripts/build.mjs` to regenerate the variables. It checks supported types, references, cycles and name collisions. Run `node scripts/build.mjs --check` to compare. The script handles the subset in this example.
3. Edit recipes.css for breakpoints, fluid type and layout. Synchronize the wide and small typography snapshots and breakpoint tokens after any change. The JSON stores px tracking at the measured size. CSS uses em so it scales. No tooling is required to use the compiled files.
4. Test touch, keyboard and reduced motion. Check the labels, graphic and body text at 390, 768, 1100 and 1440, plus both sides of any breakpoint you changed. Confirm that long labels reflow and the main document has no horizontal scroll.

~~~html
<main class="kf">
  <section class="kf-shell kf-stage">
    <h1 class="kf-title">Follow a request.</h1>
    <p class="kf-lead">See how each decision reaches the next reviewer.</p>
    <a class="kf-action" href="#review">Explore the steps ↓</a>
  </section>
  <section id="review" class="kf-shell kf-section">
    <h2 class="kf-heading">Review steps</h2>
    <div class="kf-grid">
    <article class="kf-card">
      <div class="kf-copy">
        <span class="kf-badge">01</span>
        <h3>Record the request.</h3>
        <p>Keep the source and the decision together.</p>
      </div>
      <img class="kf-art" src="intake.svg" alt="A request enters the review queue.">
    </article>
    </div>
  </section>
</main>
~~~

The snippet shows class composition. Supply your own illustration, additional steps and any project-specific spacing. The portable stylesheet implements the main primitives, card, legend grid, hero type and action. The guide describes the remaining components.

## Using the portable prompt

The ZIP includes a generic SKILL.md and this profile. In an Agent Skills host, make the extracted reverse-design directory available in the host’s skills location. With a plain chat agent, paste the instructions after the YAML header and attach the guide and token JSON when applying this style. Supply screenshots if the agent cannot inspect a live site.

- **Extract another design.** “Use reverse-design on [URL]. Build a new profile from the source. Separate measured values, estimates and proposed changes. Include DTCG tokens, responsive CSS, evidence and an original example.”
- **Apply this profile.** “Use the Cream Paper with Ink Illustrations profile to design a case intake page. Reuse its visual hierarchy and interaction rules. Draw a new document journey at desktop and mobile widths. Report the changes you made for accessibility.”
- **Check a revision.** “Compare the current page with the saved profile. Report changes to resolved token values, breakpoints and component states with selector evidence. Preserve the previous profile.”

## Source and limits

[Homepage](https://theknowledgefactory.io/) · [Page CSS](https://theknowledgefactory.io/_next/static/immutable/chunks/1rvrxspovrote.css) · [Hero CSS](https://theknowledgefactory.io/_next/static/immutable/chunks/0-gmq4heaqxmh.css) · [Geist](https://github.com/vercel/geist-font) · [Contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

The sampled homepage and its published styles were rendered locally with first-party resources in Chromium at DPR 1, 1000px viewport height and reduced motion. Motion values come from CSS. Browser rounding can turn an authored 1.5px stroke into a measured 1px border at DPR 1. The embedded setup guide and external scheduling interface were excluded. Hashed asset URLs can change. The accompanying evidence file contains selected computed styles and dimensions. No original site artwork is distributed.
