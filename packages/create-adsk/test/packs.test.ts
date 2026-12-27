import { describe, expect, it } from "vitest";
import {
  expandPackIdsToEntryIds,
  listOptionalPackIds,
  loadProfiles,
  loadRecommendedSkills,
  findOptionalPack,
  parsePackIdsFlag,
  resolvePackSelection,
} from "../src/profiles.js";
import { snapshotRoot } from "./helpers/temp-app.js";

describe("optional packs (profile depth × methodology)", () => {
  it("lists the registered workflow packs", () => {
    const profiles = loadProfiles(snapshotRoot());
    const ids = listOptionalPackIds(profiles);
    expect(ids).toEqual(["product-value-loop", "engineering-methods", "fde", "design-system"]);
    const eng = profiles.optional_packs.packs.find(
      (p) => p.id === "engineering-methods",
    );
    expect(eng?.entry_ids).toEqual(["engineering-methods"]);
    expect(eng?.docs).toBe("docs/engineering-methods.md");
  });

  it.each([["fde", "fde-kit"], ["design-system", "reverse-design"]])("resolves %s only on opt-in and selects one first-party skill", (packId, skill) => {
    const root = snapshotRoot();
    const profiles = loadProfiles(root);
    const pack = profiles.optional_packs.packs.find((p) => p.id === packId);
    expect(pack?.prompt_default).toBe(false);
    expect(Object.values(profiles.profiles).flatMap((p) => p.skills)).not.toContain(skill);
    const ids = parsePackIdsFlag(packId, profiles);
    expect(expandPackIdsToEntryIds(profiles, ids)).toEqual([skill]);
    const entry = findOptionalPack(loadRecommendedSkills(root), skill);
    const cmd = `npx skills add ${profiles.kit_source} --skill ${skill}`;
    expect(entry?.install).toBe(`${cmd} -y`);
    expect(entry?.install_global).toBe(`${cmd} -g -y`);
  });

  it("expandPackIdsToEntryIds flattens pack → recommended-skills entry ids", () => {
    const profiles = loadProfiles(snapshotRoot());
    expect(expandPackIdsToEntryIds(profiles, ["engineering-methods"])).toEqual([
      "engineering-methods",
    ]);
    expect(expandPackIdsToEntryIds(profiles, ["product-value-loop"])).toEqual([
      "product-value-loop-wondelai",
      "product-value-loop-deanpeters",
      "competitive-intelligence",
    ]);
  });

  it("parsePackIdsFlag splits comma list and rejects unknown ids", () => {
    const profiles = loadProfiles(snapshotRoot());
    expect(parsePackIdsFlag("engineering-methods", profiles)).toEqual([
      "engineering-methods",
    ]);
    expect(
      parsePackIdsFlag("product-value-loop, engineering-methods", profiles),
    ).toEqual(["product-value-loop", "engineering-methods"]);
    expect(() => parsePackIdsFlag("not-a-pack", profiles)).toThrow(/Unknown pack/);
  });

  it("resolvePackSelection: --yes defaults to none; --with-optional-packs = all; --packs wins", () => {
    const profiles = loadProfiles(snapshotRoot());
    expect(
      resolvePackSelection(
        { yes: true, withOptionalPacks: false, packs: undefined },
        profiles,
      ),
    ).toEqual([]);
    expect(
      resolvePackSelection(
        { yes: true, withOptionalPacks: true, packs: undefined },
        profiles,
      ),
    ).toEqual(["product-value-loop", "engineering-methods", "fde", "design-system"]);
    expect(
      resolvePackSelection(
        {
          yes: true,
          withOptionalPacks: true,
          packs: ["engineering-methods"],
        },
        profiles,
      ),
    ).toEqual(["engineering-methods"]);
  });
});
