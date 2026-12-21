---
name: diagram-animation
description: >-
  Creates animated diagrams from text, existing SVGs or screenshots. Use when
  asked to animate a flowchart, trace moving arrows, reveal decision branches,
  show packets moving through an architecture, or export a process walkthrough
  as a looping SVG, GIF, MP4 or WebM. Do not use for static diagrams, architecture
  decisions, general video editing, logo animation or charting time series.
---

# Diagram animation

Deliver the moving diagram, not just a storyboard. Work locally; no vendor account,
editor, or model-specific tool is required. Resolve resource paths relative to
this file, and write new files in the user's output directory.

## 1. Establish the flow

- Identify the audience, destination, supplied artwork, direction, labels, branches,
  joins and retry limits. Preserve the user's terms. Ask only if a missing fact
  changes the story (e.g. an unreadable arrowhead changes who initiates a request).
- **Text or diagram code:** turn the input into `from → to [condition]` edges,
  then draw the SVG. Use a consistent reading direction, diamonds for decisions,
  labels on exits and a separate return lane for retries. Don't infer architecture
  or business rules just to make the layout symmetric.
- **Existing SVG:** inspect as text, never execute it. Work on a copy. Reuse path
  geometry and parent transforms. Convert unsupported markup to simple shapes or
  ask for a flattened image if fidelity matters.
- **PNG/JPEG or screenshot:** inspect it at native size. Trace visible connectors
  on a transparent SVG overlay in image coordinates; keep the supplied image
  intact. If vision is unavailable, request coordinates or a vector source.
  Never upload private material to a converter.

## 2. Draw and time one loop

Default to a 1280×720, six-second loop for a new diagram. Keep supplied proportions
unless asked to reframe. Show a readable base diagram even with motion disabled.
Group simultaneous events, stagger dependent events, and distinguish *alternatives*
from consecutive steps with explicit labels. Leave a beat to read the result.

Read [the cue guide](references/cues.md) when authoring or adapting SVG. For a
worked decision example, inspect [order.svg](assets/order.svg). Set `SKILL` to
this skill's directory. Run [animate.py](scripts/animate.py) with Python 3.9+
(standard library only) to turn the annotated source into standalone animated SVG:

```sh
python3 "$SKILL/scripts/animate.py" story.source.svg story.svg
```

For a screenshot add `--background original.png`. Use new output names on reruns.
For GIF, MP4, WebM, web embeds or a host without Python, read
[export and fallback](references/export.md). Run [export.py](scripts/export.py)
only for raster/video delivery. If tools can't run, supply complete copyable SVG
and identify unverified exports; never report a render you didn't make.

## 3. Verify and hand off

1. Compare every arrow, condition and loopback to the input. Check label contrast,
   unclipped arrowheads and overlay alignment at the final size.
2. Inspect the start, each handoff and the loop seam. Confirm motion actually
   changes frames and follows the correct direction. Check that reduced motion
   leaves the whole story visible. Fix the source and rerender if needed.
3. Return the requested files, editable source, a one-sentence text alternative,
   timing and any material assumptions. Note raster dependencies, playback
   limitations and checks you couldn't perform. For revisions, edit the same
   source and regenerate affected outputs.
