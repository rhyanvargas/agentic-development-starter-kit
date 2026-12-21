"""Sample one loop of an annotated SVG with Chromium, then encode it locally."""

import argparse
import math
from pathlib import Path
import shutil
import subprocess
import tempfile
import xml.etree.ElementTree as ET

from animate import compile_svg

try:
    from playwright.sync_api import Error, sync_playwright
except ImportError:
    raise SystemExit("Media export needs Playwright. See references/export.md for setup.")


ENCODERS = {
    ".mp4": ["-c:v", "libx264", "-pix_fmt", "yuv420p", "-movflags", "+faststart"],
    ".webm": ["-c:v", "libvpx-vp9", "-pix_fmt", "yuv420p", "-crf", "24", "-b:v", "0"],
    ".gif": ["-filter_complex", "paletteuse", "-loop", "0"],
}


def capture(svg, size, frames, fps, folder, chrome):
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=chrome)
        page = browser.new_page(viewport=size, reduced_motion="no-preference",
                                java_script_enabled=False, offline=True)
        # Only serve the just-compiled SVG. No file access or remote assets.
        url = "https://diagram.invalid/frame.svg"
        page.route("**/*", lambda route: route.fulfill(content_type="image/svg+xml", body=svg)
                   if route.request.url == url else route.abort())
        page.goto(url)
        count = page.evaluate("""async () => {
          const root = document.documentElement;
          root.setAttribute('width', '100%');
          root.setAttribute('height', '100%');
          await document.fonts.ready;
          const animations = document.getAnimations();
          for (const animation of animations) animation.pause();
          await Promise.all(animations.map(a => a.ready));
          return animations.length;
        }""")
        if not count:
            raise ValueError("no active animation in Chromium")
        for i in range(frames):
            page.evaluate("t => document.getAnimations().forEach(a => a.currentTime = t)",
                          1000 * i / fps)
            page.screenshot(path=folder / f"{i:06d}.png")
        browser.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="annotated source, not compiled output")
    parser.add_argument("output", type=Path, help="new .gif, .mp4 or .webm file")
    parser.add_argument("--background", type=Path)
    parser.add_argument("--fps", type=int, default=20)
    parser.add_argument("--width", type=int, default=1280)
    parser.add_argument("--chrome", help="optional existing Chrome/Chromium executable")
    args = parser.parse_args()
    extension = args.output.suffix.lower()
    if extension not in ENCODERS or args.output.exists():
        parser.error("choose a new .gif, .mp4 or .webm path")
    if not shutil.which("ffmpeg"):
        parser.error("install FFmpeg or deliver SVG only")
    if not 1 <= args.fps <= 60 or not 2 <= args.width <= 4096 or args.width % 2:
        parser.error("use 1–60 fps and an even width from 2 to 4096")
    try:
        svg = compile_svg(args.source, args.background)
        root = ET.fromstring(svg)
        _, _, w, h = map(float, root.get("viewBox").split())
        height = 2 * round(args.width * (h / w) / 2)
        samples = float(root.get("data-duration")) * args.fps
        if not 2 <= height <= 4096 or not 2 <= samples <= 3600 or not math.isclose(samples, round(samples)):
            parser.error("use height 2–4096 and duration × fps equal to 2–3600 whole frames")
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            capture(svg, {"width": args.width, "height": height}, round(samples),
                    args.fps, folder, args.chrome)
            command = ["ffmpeg", "-v", "error", "-n", "-framerate", str(args.fps),
                       "-i", str(folder / "%06d.png")]
            if extension == ".gif":
                # Two passes avoid buffering every full-size frame while building the palette.
                palette = str(folder / "palette.png")
                subprocess.run([*command, "-vf", "palettegen", palette], check=True)
                command.extend(["-i", palette])
            subprocess.run([*command, *ENCODERS[extension], str(args.output.resolve())], check=True)
        print(f"{args.output}: {args.width}×{height}, {round(samples)} frames at {args.fps} fps")
    except (Error, OSError, ValueError, OverflowError, ET.ParseError, subprocess.CalledProcessError) as err:
        parser.error(str(err))


if __name__ == "__main__":
    main()
