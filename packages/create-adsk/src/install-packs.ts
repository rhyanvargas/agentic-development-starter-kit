import { expandPackIdsToEntryIds, findOptionalPack, loadRecommendedSkills } from "./profiles.js";
import { buildOptionalPackArgv, resolveSkillsRunnerArgv, runSkills, type RunCommand } from "./skills.js";
import type { ProfilesFile, Scope } from "./types.js";

export async function installPacks(
  snapshotRoot: string,
  profiles: ProfilesFile,
  optionalPacks: string[],
  opts: { scope: Scope; target: string; dryRun: boolean; run?: RunCommand },
): Promise<void> {
  const entryIds = expandPackIdsToEntryIds(profiles, optionalPacks);
  if (entryIds.length > 0) {
    const recommended = loadRecommendedSkills(snapshotRoot);
    for (const entryId of entryIds) {
      const entry = findOptionalPack(recommended, entryId);
      if (!entry) {
        throw new Error(`Unknown optional pack entry: ${entryId}`);
      }
      const installCmd =
        opts.scope === "global"
          ? (entry.install_global ?? entry.install)
          : (entry.install ?? entry.install_global);
      if (!installCmd) {
        throw new Error(
          `Optional pack entry ${entryId} has no install command`,
        );
      }
      const packArgv = resolveSkillsRunnerArgv(
        buildOptionalPackArgv(installCmd, opts.scope, true),
      );
      if (opts.dryRun) {
        console.log(
          `[dry-run] would run pack entry ${entryId}: ${packArgv.join(" ")}`,
        );
      }
      const packResult = await runSkills(packArgv, {
        cwd: opts.target,
        dryRun: opts.dryRun,
        run: opts.run,
      });
      if (packResult.code !== 0) {
        throw new Error(`optional pack install failed: ${entryId}`);
      }
    }
  } else if (opts.dryRun) {
    console.log("[dry-run] packs: none");
  }
}
