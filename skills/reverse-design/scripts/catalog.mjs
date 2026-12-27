// Project-owned, portable profile snapshots. No profile-supplied paths are followed.
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { grade } from "./grade.mjs";
import { profileName } from "./profile-name.mjs";

const refs = fileURLToPath(new URL("../references/", import.meta.url));
const json = file => JSON.parse(readFileSync(file, "utf8"));
const nonempty = x => typeof x === "string" && x.trim().length > 0;

function validate(entry) {
  const { id, name } = profileName(entry);
  if (entry.id !== id || entry.name !== name ||
      typeof entry.version !== "string" || !/^\d+\.\d+(?:\.\d+)?$/.test(entry.version)) {
    throw Error("Profile identity or version mismatch");
  }
  if (![entry.origin, entry.fit, entry.guide].every(nonempty) ||
      !Array.isArray(entry.visualEvidence) || entry.visualEvidence.filter(nonempty).length < 2 ||
      !entry.tokens || typeof entry.tokens !== "object" || Array.isArray(entry.tokens) ||
      !Object.keys(entry.tokens).some(key => !key.startsWith("$"))) {
    throw Error("Supply origin, fit, two visual observations, guide text and token data");
  }
  return id + "@" + entry.version;
}

function builtin(id) {
  const p = json(join(refs, "profiles.json")).profiles.find(row => row.id === id);
  if (!p) throw Error("Unknown bundled profile");
  return { ...p, guide: readFileSync(join(refs, p.guide), "utf8"), tokens: json(join(refs, p.tokens)) };
}

const [dir, op, arg, ...rest] = process.argv.slice(2);
if (!dir || !op) throw Error("Usage: node catalog.mjs DIRECTORY save|import|list|use|check [arguments]");
const pin = join(dir, "active.json");

function readProfile(key) {
  if (typeof key !== "string" || !/^[a-z0-9-]+@\d+\.\d+(?:\.\d+)?$/.test(key)) throw Error("Expected id@version");
  const entry = json(join(dir, key + ".json"));
  if (validate(entry) !== key) throw Error("Profile does not match its filename");
  return entry;
}

switch (op) {
  case "save":
  case "import": {
    const entry = op === "save" ? builtin(arg) : json(arg);
    const key = validate(entry);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, key + ".json"), JSON.stringify(entry, null, 2) + "\n", { flag: "wx" });
    console.log(key);
    break;
  }
  case "list": {
    const active = existsSync(pin) ? json(pin).profile : null;
    const profiles = readdirSync(dir).filter(f => f.endsWith(".json") && f.includes("@"))
      .map(f => validate(readProfile(f.slice(0, -5))));
    if (active) readProfile(active);
    console.log(JSON.stringify({ active, profiles }));
    break;
  }
  case "use": {
    readProfile(arg);
    const temp = pin + "." + process.pid;
    writeFileSync(temp, JSON.stringify({ profile: arg }) + "\n", { flag: "wx" });
    renameSync(temp, pin);
    console.log(arg);
    break;
  }
  case "check": {
    if (!arg) throw Error("Provide review JSON files");
    const key = json(pin).profile;
    const entry = readProfile(key);
    const results = [arg, ...rest].map(path => grade(json(path)));
    const consistent = results.every(result =>
      (result.profile === key || result.profile === entry.id + " " + entry.version) &&
      result.verdict === "PASS");
    console.log(JSON.stringify({ profile: key, consistent, results }, null, 2));
    if (!consistent) process.exitCode = 1;
    break;
  }
  default: throw Error("Unknown catalog operation");
}
