# Delivery by destination

**Browser or docs:** use the compiled `.svg` as an image, e.g.
`<img src="story.svg" alt="The app sends a request to the API.">`. It includes
its CSS and needs no JavaScript. Some viewers strip CSS or freeze SVG. Check the
target, and use GIF if necessary. Avoid inlining multiple copies with colliding IDs.

**Slides or chat:** GIF loops automatically, but has a limited palette. Try 960 px
at 20 fps; reduce dimensions before sacrificing legibility or dropping steps.
**Video:** MP4 (H.264) for broad compatibility, WebM (VP9) for the web. Video
contains one cycle; enable looping in the player. Provide a static alternative
and playback controls for viewers who need reduced motion.

## Local media export

Use an environment with Python, Playwright for Python, Chromium, and FFmpeg
with the chosen encoder on `PATH`. If missing and installation is allowed, use a
virtual environment (`python3 -m venv .venv`, activate it), then:

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
```

Alternatively, skip the browser download and pass `--chrome /path/to/chrome`.
Install FFmpeg through the host package manager. Use the **annotated source**,
not the compiled SVG, and the same `--background` if applicable:

```sh
python3 "$SKILL/scripts/export.py" story.source.svg story.gif --width 960 --fps 20
python3 "$SKILL/scripts/export.py" story.source.svg story.mp4 --width 1280 --fps 30
```

Use `.webm` for VP9. Set a solid base for media; transparent areas render white.
Width must be even; height is derived from the viewBox and rounded to even.
Both dimensions must be 2–4096 pixels, fps 1–60, duration × fps 2–3600 whole
frames. Prefer 10, 20 or 25 fps for exact GIF centiseconds. Frames occupy
temporary disk space. Capture samples `[0, duration)` so the seam isn't duplicated.

Verify the actual stream (`ffprobe -v error -count_frames -show_entries
stream=codec_name,width,height,nb_read_frames:format=duration story.mp4`) and
compare decoded frames across cues. A valid container can still be static.

## Without a runtime

If you can only return text, author the final SVG directly. Keep the base drawing
static. Replace the motion attributes with CSS; for example, insert these
siblings in an SVG with a visible track from `(200,100)` to `(440,100)`:

```svg
<path id="request" d="M200 100H440" pathLength="1000" fill="none" opacity="0"
      stroke="#007967" stroke-width="14" stroke-linecap="round" stroke-dasharray="1 1100"/>
<style>
  @media (prefers-reduced-motion: no-preference) {
    #request { animation: travel 3s linear infinite }
    @keyframes travel {
      0% { opacity:0; stroke-dashoffset:0 }
      5%,55% { opacity:1 }
      60%,100% { opacity:0; stroke-dashoffset:-999 }
    }
  }
</style>
```

Use unique IDs and keyframe names. Convert other windows to percentages of
the common cycle. For requested media, supply annotated source plus the exact
command and missing prerequisites. Don't substitute an SVG with a video extension.
