// Build a local plugin marketplace from the kit's single first-party skill.
// Only include files in the Git index, never project briefs or local profiles.
import { execFileSync } from "node:child_process";
import { copyFileSync, lstatSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const [, , destination, ...extra] = process.argv;
if (!destination || extra.length || destination.startsWith("-")) {
  throw new Error("Usage: node scripts/build-design-system.mjs <new-directory>");
}
const output = resolve(destination);
const name = "plugin-design-system";
const plugin = join(output, "plugins", name);
const source = "skills/reverse-design";
const files = execFileSync("git", ["ls-files", "-z", "--", source], {
  cwd: root, encoding: "utf8",
}).split("\0").filter(Boolean);

for (const path of ["SKILL.md", "references/profiles.json", "scripts/grade.mjs", "assets/Design-Brief.html"]) {
  if (!files.includes(source + "/" + path)) throw new Error("Untracked or missing " + path);
}
mkdirSync(output); // Existing directories must never be overwritten.
function emit(path, data) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(data, null, 2) + "\n", { flag: "wx" });
}
for (const file of [...files, "LICENSE", "NOTICE"]) {
  const input = join(root, file);
  if (!lstatSync(input).isFile()) throw new Error("Expected regular file: " + file);
  const target = join(plugin, file);
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(input, target);
}
const identity = {
  name, version: "2.2.0",
  description: "Capture visual identities, guide design briefs and evaluate cross-format visual storytelling.",
  author: { name: "ADSK contributors" },
  repository: "https://github.com/rhyanvargas/agentic-development-starter-kit",
  license: "Apache-2.0 AND OFL-1.1",
};
emit(join(plugin, "plugin.json"), {
  $schema: "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json", ...identity,
});
emit(join(plugin, ".codex-plugin/plugin.json"), {
  ...identity, skills: "./skills/", interface: { displayName: "ADSK Design System" },
});
emit(join(output, ".agents/plugins/marketplace.json"), {
  name: "adsk-design", interface: { displayName: "ADSK Design" },
  plugins: [{
    name, source: { source: "local", path: "./plugins/" + name },
    policy: { installation: "AVAILABLE", authentication: "ON_INSTALL" },
    category: "Productivity",
  }],
});
console.log("Built " + plugin);
