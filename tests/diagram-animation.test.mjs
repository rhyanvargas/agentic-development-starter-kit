import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const skill = fileURLToPath(new URL("../skills/diagram-animation/", import.meta.url));
const run = (script, ...args) =>
  spawnSync("python3", [join(skill, "scripts", script), ...args], { encoding: "utf8" });

function scene(t, body) {
  const dir = mkdtempSync(join(tmpdir(), "diagram-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const source = join(dir, "source.svg");
  writeFileSync(source, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" data-duration="1">
    <title>Example</title><desc>Route from right to left</desc>${body}</svg>`);
  return { dir, source, output: join(dir, "result.svg") };
}

test("the shipped example compiles to a standalone reduced-motion-aware loop", (t) => {
  const { output } = scene(t, "");
  const result = run("animate.py", join(skill, "assets/order.svg"), output);
  assert.equal(result.status, 0, result.stderr);
  const svg = readFileSync(output, "utf8");
  assert.match(svg, /@media \(prefers-reduced-motion: no-preference\)/);
  assert.match(svg, /animation:cue0 6\.0s linear infinite/);
  assert.match(svg, /stroke-dashoffset:-999/);
  assert.match(svg, /Ship now/);
  assert.match(svg, /Backorder/);
  assert.doesNotMatch(svg, /data-motion|<script|href=/);
});

test("reverse, draw and reveal share a timeline and preserve transformed geometry", (t) => {
  const { source, output } = scene(t, `<g transform="translate(5 5)">
    <path d="M0 0H90" stroke="red" data-motion="reverse 0 0.5"/>
    <path d="M0 0H90" stroke="red" data-motion="draw 0.5 1"/>
    <text data-motion="reveal 0.1 0.3">Label</text></g>`);
  const result = run("animate.py", source, output);
  assert.equal(result.status, 0, result.stderr);
  const svg = readFileSync(output, "utf8");
  assert.match(svg, /translate\(5 5\)/);
  assert.match(svg, /cue0.*stroke-dashoffset:-999.*50\.000000%\{opacity:0;stroke-dashoffset:0/);
  assert.match(svg, /cue1.*stroke-dashoffset:1000.*stroke-dashoffset:0/);
  assert.match(svg, /cue2.*30\.000000%\{opacity:1\}/);
  assert.match(svg, /<text data-cue="cue2">Label/);
  assert.notEqual(run("animate.py", source, source).status, 0);
  assert.match(readFileSync(source, "utf8"), /data-motion="reverse/);
});

const pixel = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=";
const trace = '<path d="M10 50H90" stroke="red" stroke-width="8" data-motion="reverse 0 1"/>';

test("embeds an image below the overlay without a filesystem link", (t) => {
  const { dir, source, output } = scene(t, trace);
  const png = join(dir, "private.png");
  writeFileSync(png, Buffer.from(pixel, "base64"));
  const result = run("animate.py", source, output, "--background", png);
  assert.equal(result.status, 0, result.stderr);
  const svg = readFileSync(output, "utf8");
  assert.ok(svg.includes(`data:image/png;base64,${pixel}`));
  assert.ok(svg.indexOf("<image") < svg.indexOf("<path"));
  assert.match(svg, /xMidYMid meet/);
  assert.doesNotMatch(svg, /private\.png/);
});

test("fails closed on unsupported content or invalid motion", (t) => {
  for (const body of [
    "<script/>", '<g onload="go()"/>', '<rect fill="url(https://example.org)"/>',
    '<image href="file:///tmp/private.png"/>', '<path style="fill:red"/>',
    '<g data-motion="flow 0 1"/>', '<g data-motion="pulse 0 2"/>',
    '<g data-motion="pulse NaN 1"/>', '<g data-motion="unknown 0 1"/>',
    '<g data-motion="reveal 0 1"/>', "",
  ]) {
    const { source, output } = scene(t, body + (body ? trace : ""));
    const result = run("animate.py", source, output);
    assert.notEqual(result.status, 0, body);
    assert.match(result.stderr, /error:/);
    assert.doesNotMatch(result.stderr, /Traceback/);
  }
});

test("media samples move right to left in all three encodings", {
  skip: !process.env.DIAGRAM_CHROME,
}, (t) => {
  const { dir, source } = scene(t, trace);
  const png = join(dir, "background.png");
  const background = spawnSync("ffmpeg", ["-v", "error", "-f", "lavfi", "-i",
    "color=c=lime:s=160x90", "-frames:v", "1", png]);
  assert.equal(background.status, 0, background.stderr.toString());
  for (const ext of ["mp4", "webm", "gif"]) {
    const file = join(dir, `result.${ext}`);
    const result = run("export.py", source, file, "--width", "100", "--fps", "10",
      "--chrome", process.env.DIAGRAM_CHROME, "--background", png);
    assert.equal(result.status, 0, result.stderr);
    const decoded = spawnSync("ffmpeg", ["-v", "error", "-i", file, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]);
    assert.equal(decoded.status, 0, decoded.stderr.toString());
    assert.equal(decoded.stdout.length, 10 * 100 * 100 * 3);
    // The 16:9 image fits the square, with white padding above and below.
    const red = (y) => decoded.stdout[(y * 100 + 50) * 3];
    assert.ok(red(10) > 220 && red(50) < 30 && red(90) > 220, ext);
    const green = (frame, x) => decoded.stdout[((frame * 100 + 50) * 100 + x) * 3 + 1];
    assert.ok(green(2, 74) < 100 && green(2, 26) > 200, ext);
    assert.ok(green(8, 26) < 100 && green(8, 74) > 200, ext);
  }
});
