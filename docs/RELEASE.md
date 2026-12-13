# Release create-adsk to npm

**The release PR merge authorizes publication.** A normal feature PR, a kit release or a local preview does not publish the CLI.

## Prepare once

Use a full clone with Git tags, Node.js 24, npm, Bash, Git and the GitHub CLI. Authenticate with `gh auth login` and configure Git push access to `origin`. Use `npm ci` for dependencies. pnpm is optional and runs the same root scripts. Commit only the npm lockfile.

Keep the npm [trusted publisher](https://docs.npmjs.com/trusted-publishers/) configured for this repository and `publish-create-adsk.yml`. The workflow needs permission to push package tags. Require PR reviews on main if the team needs an enforced approval count.

## Ship a release

Start on clean, current main after merging the changes you want to ship.

```sh
git pull --ff-only --tags
pnpm release
```

With npm, run `npm run release`. The command compares the package and lockfile with npm, lists changes since the last CLI tag and suggests a version. Type a bump level or press Enter to cancel. Review the suggestion against actual compatibility.

| Intent | pnpm | npm |
| --- | --- | --- |
| Compare workspace and npm | `pnpm release:status` | `npm run release:status` |
| Preview without writes | `pnpm release:dry` | `npm run release:dry` |
| Fix a bug | `pnpm release:patch` | `npm run release:patch` |
| Add a compatible feature | `pnpm release:minor` | `npm run release:minor` |
| Introduce a breaking change | `pnpm release:major` | `npm run release:major` |

1. The command creates a release branch, updates the version, lockfile, package changelog and snapshot, runs checks, pushes and opens a PR. Explicit bump commands skip the prompt.
2. Review the changed files and edit generated commit subjects into useful release notes. Wait for CI. Merge the release PR into main using squash or a merge commit.
3. [Publish workflow](../.github/workflows/publish-create-adsk.yml) checks the merged PR, branch name, version increment, lockfile and changelog. It tests and packs the CLI, tags the merge commit, publishes via OIDC and checks npm's `gitHead`.
4. Return to main and refresh tags before preparing another release. Run `./scripts/verify-create-adsk-registry.sh --npx` to smoke-test the published CLI.

## Recover safely

- **Local failure** - Inspect `git status` on the release branch. Fix the failing check and finish that PR. If the branch was pushed but PR creation failed, run `gh pr create --base main` from it.
- **Workflow failure** - Inspect the failed step and rerun the original workflow after fixing transient issues. The workflow skips published versions and fails on a conflicting commit. Never move a published tag.
- **Manual test** - Run the publish workflow with dry run enabled to build and pack only. A live manual retry requires selecting the matching existing package tag. Pushing a tag alone no longer publishes.
- **Bad release** - Fix or revert the change and ship a new patch. Published versions are immutable.

## GitHub kit releases

The separate [release-please workflow](../.github/workflows/release-please.yml) uses Conventional Commits to maintain [the kit changelog](../CHANGELOG.md) and `version.txt`. Merge its PR to create a GitHub `vX.Y.Z` release. If the PR is stale, run `gh workflow run release-please.yml`. The npm package uses independent `create-adsk-vX.Y.Z` tags.
