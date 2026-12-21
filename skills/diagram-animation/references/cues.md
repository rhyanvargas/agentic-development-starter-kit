# Authoring the source SVG

Use ordinary, editable SVG with one `data-duration` (seconds, default 6) on
the root and `data-motion="effect start end"` on each moving element. Every
cue uses **absolute seconds** on the same repeating timeline. For example,
“show the request from the app to the API, then highlight the API”:

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="640" height="200"
     viewBox="0 0 640 200" data-duration="3" role="img" aria-labelledby="t d">
  <title id="t">Request</title>
  <desc id="d">The app sends a request to the API.</desc>
  <rect width="640" height="200" fill="white"/>
  <path d="M200 100H440" stroke="#667085" stroke-width="3"/>
  <path d="M440 100L424 92V108Z" fill="#667085"/>
  <path d="M200 100H440" stroke="#007967" stroke-width="14" data-motion="flow 0.2 1.8"/>
  <g fill="#eef2ff">
    <rect x="40" y="60" width="160" height="80" rx="16"/>
    <rect x="440" y="60" width="160" height="80" rx="16"/>
  </g>
  <g font-family="sans-serif" font-size="24" text-anchor="middle">
    <text x="120" y="108">App</text><text x="520" y="108">API</text>
  </g>
  <rect x="440" y="60" width="160" height="80" rx="16" fill="none"
        stroke="#007967" stroke-width="5" data-motion="pulse 1.6 2.8"/>
</svg>
```

| Effect | Apply to | Playback |
|---|---|---|
| `flow` / `reverse` | One open path per connector, no arrow marker on the overlay | Round particle follows `d` forward / backward. Stroke width sets size. |
| `draw` | Copy of a path, typically 3–6 px wide | Progressively traces the connector, then fades. |
| `pulse` | Extra outline, badge or highlight group | Fades in and out; never use on the only copy of a label. |
| `reveal` | Node group or caption | Fades in, holds, fades out over the final 5%. End by 95% of duration. |

All but `reveal` are overlays, hidden outside their window and in reduced motion.
For a particle stream, duplicate the overlay with staggered windows. For a soft
halo, put a larger duplicate in a low-opacity parent group. Set inherited opacity
on a **parent**; a cue owns its own opacity. Give badge numbers and conditions a
static text equivalent. Use color as reinforcement, never as the sole branch key.

## Adapting artwork

- Include a finite `viewBox`, `<title>` and `<desc>`. Match width and height to
  the viewBox ratio. Use generous gutters; wrap long labels with `tspan`.
  Use rounded elbows (`H… Q… V…`), curves (`C…`) or straight paths (`L…`).
  Split multi-subpath connectors; check path start vs arrowhead before choosing direction.
- Keep an existing path as the static track. Duplicate just its `d` and transform
  in the same group; avoid copying IDs, markers or dashed strokes onto the particle.
  Move presentation styles to attributes. The compiler accepts basic geometry,
  text, groups, markers, patterns, clipping and gradients, named/hex paints and
  local `url(#id)` references. It rejects stylesheets, events, links, embedded
  objects, DTDs and arbitrary images. Do not strip unsupported elements silently.
- For an image of size `W × H`, start with `viewBox="0 0 W H"` and **no opaque
  background rect**. Use `--background` on both commands. The image is centered
  and contained, not cropped. For a changed canvas `w × h`, map pixel `(x,y)` to
  `((w-W*s)/2+x*s, (h-H*s)/2+y*s)` where `s=min(w/W,h/H)` and the origin is zero.
  The compiled SVG embeds the pixels; the editable overlay still needs the original.
