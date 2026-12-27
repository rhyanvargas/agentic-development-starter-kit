import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { readConfig, writeConfig } from "../src/config.js";
import type { RunCommand } from "../src/skills.js";
import { runUpdate } from "../src/update.js";
import type { AdskConfig } from "../src/types.js";
import { makeTempApp, snapshotRoot } from "./helpers/temp-app.js";

function fakeUpdateRunner(calls: string[][]): RunCommand {
  return async (argv) => {
    calls.push(argv);
    return { code: 0, argv };
  };
}

describe("update integration", () => {
  // REQ-008
  it("update refreshes skills and Cursor without --from", async () => {
    const app = makeTempApp();
    const cfg: AdskConfig = {
      version: 1,
      profile: "delivery",
      cursor: "commands",
      rules: "none",
      scope: "project",
      kitRef: "old@ref",
      optionalPacks: [],
    };
    writeConfig(app, cfg);
    mkdirSync(join(app, ".agents", "skills", "spec-driven-workflow"), {
      recursive: true,
    });
    writeFileSync(
      join(app, ".agents", "skills", "spec-driven-workflow", "SKILL.md"),
      "# s\n",
    );

    const calls: string[][] = [];
    const next = await runUpdate({
      target: app,
      dryRun: false,
      forceRules: false,
      snapshotRoot: snapshotRoot(),
      run: fakeUpdateRunner(calls),
    });

    expect(calls[0].join(" ")).toContain("skills update");
    expect(calls[0]).toContain("-p");
    expect(existsSync(join(app, ".cursor", "commands", "draft-spec.md"))).toBe(
      true,
    );
    expect(next.kitRef).not.toBe("old@ref");
  });

  it("update with cursor none skips Cursor writes", async () => {
    const app = makeTempApp();
    writeConfig(app, {
      version: 1,
      profile: "skills-only",
      cursor: "none",
      rules: "none",
      scope: "project",
      kitRef: "old@ref",
      optionalPacks: [],
    });
    await runUpdate({
      target: app,
      dryRun: false,
      forceRules: false,
      snapshotRoot: snapshotRoot(),
      run: fakeUpdateRunner([]),
    });
    expect(existsSync(join(app, ".cursor", "commands"))).toBe(false);
  });
});

describe("opt-in packs on existing installs", () => {
  function setup() {
    const target = makeTempApp();
    writeConfig(target, {
      version: 1, profile: "core", scope: "project", cursor: "none", rules: "none",
      kitRef: "old@ref", optionalPacks: ["engineering-methods"],
    });
    const calls: string[][] = [];
    const opts = {
      target, dryRun: false, forceRules: false, packsFlag: "fde,fde",
      snapshotRoot: snapshotRoot(), run: fakeUpdateRunner(calls),
    };
    return { calls, opts };
  }

  it.each([["fde", "fde-kit"], ["design-system", "reverse-design"]])("adds %s once and preserves other packs on refresh", async (packId, skill) => {
    const { calls, opts } = setup();
    await runUpdate({ ...opts, packsFlag: `${packId},${packId}` });
    const result = await runUpdate({ ...opts, packsFlag: packId });
    expect(result.optionalPacks).toEqual(["engineering-methods", packId]);
    expect(calls.filter(cmd => cmd.includes(skill))).toHaveLength(1);
  });

  it("rejects unknown IDs before update and does not save a preview", async () => {
    const { calls, opts } = setup();
    await expect(runUpdate({ ...opts, packsFlag: "typo" })).rejects.toThrow(/Unknown pack/);
    expect(calls).toHaveLength(0);
    await runUpdate({ ...opts, dryRun: true });
    expect(readConfig(opts.target)?.optionalPacks).toEqual(["engineering-methods"]);
  });

  it("does not record a failed pack install", async () => {
    const { opts } = setup();
    await expect(runUpdate({ ...opts, run: async argv => ({
      argv, code: argv.includes("fde-kit") ? 1 : 0,
    }) })).rejects.toThrow(/pack install failed/);
    expect(readConfig(opts.target)?.kitRef).toBe("old@ref");
    expect(readConfig(opts.target)?.optionalPacks).toEqual(["engineering-methods"]);
  });
});
