"""Compile motion cues on a static SVG into a self-contained CSS animation."""

import argparse
import base64
import math
from pathlib import Path
import re
import xml.etree.ElementTree as ET


SVG = "{http://www.w3.org/2000/svg}"
ET.register_namespace("", SVG[1:-1])
TAGS = {SVG + name for name in """
    svg title desc defs g path rect circle ellipse line polyline polygon text tspan
    marker linearGradient radialGradient stop clipPath pattern
""".split()}
ATTRS = set("""
    id role aria-label aria-labelledby aria-hidden viewBox preserveAspectRatio
    width height x y cx cy r rx ry x1 x2 y1 y2 dx dy d points transform
    fill fill-opacity fill-rule stroke stroke-width stroke-opacity stroke-linecap
    stroke-linejoin stroke-dasharray stroke-dashoffset opacity vector-effect
    font-family font-size font-weight font-style text-anchor dominant-baseline
    letter-spacing text-decoration marker-end marker-start markerWidth markerHeight
    markerUnits refX refY orient gradientUnits gradientTransform offset stop-color
    stop-opacity clip-path clip-rule patternUnits patternTransform
    data-motion data-duration
""".split())


def check_source(root):
    """Accept a passive drawing subset, never copy active content or external links."""
    if root.tag != SVG + "svg":
        raise ValueError("expected an SVG document with xmlns='http://www.w3.org/2000/svg'")
    for tag in ("title", "desc"):
        if not root.findtext(SVG + tag, "").strip():
            raise ValueError(f"provide a nonempty <{tag}>")
    for elem in root.iter():
        if elem.tag not in TAGS:
            raise ValueError(f"unsupported element: {elem.tag}")
        for name, value in elem.attrib.items():
            if name not in ATTRS:
                raise ValueError(f"unsupported attribute: {name}")
            if name in ("fill", "stroke", "marker-end", "marker-start", "clip-path",
                        "stop-color") and not re.fullmatch(
                r"#[0-9a-fA-F]{3,8}|[a-zA-Z]+|url\(#[\w.-]+\)", value
            ):
                raise ValueError(f"use a named color, hex color or local url(#id) for {name}")


def effect(elem, duration, index):
    parts = elem.attrib.pop("data-motion").split()
    if len(parts) != 3:
        raise ValueError("expected data-motion='effect start end' in seconds")
    kind, start, end = parts
    a, b = float(start) / duration, float(end) / duration
    if not 0 <= a < b <= 1:
        raise ValueError(f"cue must be inside 0..{duration}s: {parts}")
    name = f"cue{index}"
    elem.set("data-cue", name)
    easing = "linear"
    if kind == "reveal":
        if b > .95:
            raise ValueError("finish reveals by 95% of the loop to allow a fade-out")
        frames = [(0, 0), (a, 0), (b, 1), (.95, 1), (1, 0)]
        easing = "ease-in-out"
    else:
        # Motion layers disappear at the seam and when animation is disabled.
        elem.set("opacity", "0")
        if kind == "pulse":
            frames = [(a, 0), ((a + b) / 2, 1), (b, 0)]
            easing = "ease-in-out"
        elif kind in ("flow", "reverse", "draw"):
            if elem.tag != SVG + "path" or not elem.get("d", "").strip():
                raise ValueError(f"{kind} needs a path with d")
            elem.set("fill", "none")
            elem.set("pathLength", "1000")
            elem.set("stroke-linecap", "round")
            elem.set("stroke-dasharray", "1000 1000" if kind == "draw" else "1 1100")
            first, last = {"draw": (1000, 0), "flow": (0, -999), "reverse": (-999, 0)}[kind]
            frames = []
            for fraction, alpha in [(0, 0), (.08, 1), (.92, 1), (1, 0)]:
                offset = first + (last - first) * fraction
                frames.append((a + fraction * (b - a), f"{alpha};stroke-dashoffset:{offset:g}"))
        else:
            raise ValueError(f"unknown effect: {kind}")
    keys = "".join(f"{t * 100:.6f}%{{opacity:{value}}}" for t, value in frames)
    return (f"@keyframes {name}{{{keys}}}\n"
            f'[data-cue="{name}"]{{animation:{name} {duration}s {easing} infinite}}')


def compile_svg(source, background=None):
    text = source.read_text(encoding="utf-8")
    if "<!DOCTYPE" in text:
        raise ValueError("remove DTDs before use")
    root = ET.fromstring(text)
    check_source(root)
    bounds = root.get("viewBox", "").replace(",", " ").split()
    if len(bounds) != 4:
        raise ValueError("provide viewBox='x y width height'")
    root.set("viewBox", " ".join(bounds))
    x, y, w, h = map(float, bounds)
    if not all(map(math.isfinite, (x, y, w, h))) or min(w, h) <= 0:
        raise ValueError("expected a finite viewBox with positive width and height")
    duration = float(root.get("data-duration", "6"))
    if not math.isfinite(duration) or duration <= 0:
        raise ValueError("data-duration must be positive and finite")
    root.set("data-duration", str(duration))
    if background:
        data = background.read_bytes()
        if data.startswith(b"\x89PNG\r\n\x1a\n"):
            mime = "png"
        elif data.startswith(b"\xff\xd8\xff"):
            mime = "jpeg"
        else:
            raise ValueError("background must be PNG or JPEG")
        url = f"data:image/{mime};base64," + base64.b64encode(data).decode("ascii")
        image = ET.Element(SVG + "image", x=str(x), y=str(y), width=str(w), height=str(h),
                           href=url, preserveAspectRatio="xMidYMid meet")
        root.insert(0, image)

    cues = [e for e in root.iter() if "data-motion" in e.attrib]
    if not cues:
        raise ValueError("no data-motion cues found")
    css = "\n".join(effect(e, duration, i) for i, e in enumerate(cues))
    ET.SubElement(root, SVG + "style").text = (
        "\n@media (prefers-reduced-motion: no-preference){\n" + css + "\n}\n"
    )
    return ET.tostring(root, encoding="unicode")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--background", type=Path, help="local PNG or JPEG to embed")
    args = parser.parse_args()
    try:
        result = compile_svg(args.source, args.background)
        with args.output.open("x", encoding="utf-8") as out:
            out.write(result)
    except (OSError, ET.ParseError, ValueError) as err:
        parser.error(str(err))


if __name__ == "__main__":
    main()
