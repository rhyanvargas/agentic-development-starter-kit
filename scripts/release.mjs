import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { createInterface } from 'node:readline/promises'
import { pathToFileURL } from 'node:url'

const root = 'packages/create-adsk'
const manifest = root + '/package.json'
const notes = root + '/CHANGELOG.md'
const json = (path) => JSON.parse(readFileSync(path, 'utf8'))
const run = (cmd, ...args) =>
  execFileSync(cmd, args, { encoding: 'utf8' }).trim()
const git = (...args) => run('git', ...args)
const check = (ok, message) => {
  if (!ok) throw new Error(message)
}
const levels = ['major', 'minor', 'patch']

export function bump(version, level) {
  check(
    /^\d+\.\d+\.\d+$/.test(version) && levels.includes(level),
    'Expected X.Y.Z and major, minor or patch',
  )
  const i = levels.indexOf(level)
  return version
    .split('.')
    .map((n, j) => (j < i ? n : j === i ? Number(n) + 1 : 0))
    .join('.')
}

export function suggest(log) {
  if (/^(?:\w+(?:\([^)]+\))?!:|BREAKING[ -]CHANGE:)/m.test(log)) return 'major'
  return /^feat(?:\([^)]+\))?:/m.test(log) ? 'minor' : 'patch'
}

export function validateRelease(previous, version, lock, branch, heading) {
  check(
    levels.some((level) => bump(previous, level) === version),
    'Expected one version increment',
  )
  check(
    version === lock &&
      branch === 'release/create-adsk-v' + version &&
      heading === '## ' + version,
    'Release branch, lockfile and changelog must match the package',
  )
}

async function main([mode, ...rest]) {
  const pkg = json(manifest)
  const current = pkg.version
  const lock = json('package-lock.json')
  const entry = lock.packages[root]
  if (mode === 'validate') {
    return validateRelease(
      JSON.parse(git('show', 'HEAD^1:' + manifest)).version,
      current,
      entry.version,
      rest[0],
      readFileSync(notes, 'utf8').split('\n')[0],
    )
  }
  check(
    !rest.length && [undefined, 'status', 'dry', ...levels].includes(mode),
    'Use status, dry, patch, minor or major',
  )
  const latest = run(
    'npm',
    'view',
    'create-adsk@latest',
    'version',
    '--registry=https://registry.npmjs.org',
  )
  const tag = 'create-adsk-v' + current
  console.log('Workspace ' + current + ' | npm latest ' + latest)
  if (mode === 'status') return
  check(
    current === latest && entry.version === current,
    'Reconcile package, lockfile and npm first',
  )
  check(!git('status', '--porcelain'), 'Commit or stash changes first')
  git('merge-base', '--is-ancestor', tag, 'HEAD')
  const range = tag + '..HEAD'
  const changes = git(
    'log',
    '--no-merges',
    '--format=- %s (%h)',
    range,
    '--',
    root,
    'profiles.json',
    'recommended-skills.json',
    'skills',
    '.cursor/commands',
    '.cursor/rules',
    'scripts/prepare-create-adsk-snapshot.sh',
    'package-lock.json',
  )
  if (!changes) return console.log('No package or kit changes since ' + tag)
  const recommended = suggest(git('log', '--no-merges', '--format=%B', range))
  console.log(
    changes,
    '\nSuggested ' + recommended + ' -> ' + bump(current, recommended),
  )
  if (mode === 'dry') return
  check(
    git('branch', '--show-current') === 'main' &&
      git('rev-parse', 'HEAD') ===
        git('ls-remote', 'origin', 'refs/heads/main').split(/\s/)[0],
    'Start from up-to-date main',
  )
  run('gh', 'auth', 'status')
  check(
    !run(
      'gh',
      'pr',
      'list',
      '--base',
      'main',
      '--state',
      'open',
      '--limit',
      '1000',
      '--json',
      'headRefName',
      '--jq',
      '.[] | select(.headRefName | startswith("release/create-adsk-v")) | .headRefName',
    ),
    'Release PR already open',
  )
  if (!mode) {
    check(
      process.stdin.isTTY,
      'Choose release:patch, release:minor or release:major',
    )
    const ui = createInterface({ input: process.stdin, output: process.stdout })
    try {
      mode = (
        await ui.question(
          'Open release PR? Type patch, minor or major (Enter cancels) ',
        )
      ).trim()
    } finally {
      ui.close()
    }
    if (!mode) return
  }
  const next = bump(current, mode)
  const branch = 'release/create-adsk-v' + next
  const title = 'chore(create-adsk): release ' + next
  check(
    !git(
      'ls-remote',
      'origin',
      'refs/tags/create-adsk-v' + next,
      'refs/heads/' + branch,
    ),
    'Release ref already exists',
  )
  check(
    !JSON.parse(
      run(
        'npm',
        'view',
        'create-adsk',
        'versions',
        '--json',
        '--registry=https://registry.npmjs.org',
      ),
    ).includes(next),
    'Already published',
  )
  git('switch', '-c', branch)
  pkg.version = entry.version = next
  for (const [path, data] of [
    [manifest, pkg],
    ['package-lock.json', lock],
  ]) {
    writeFileSync(path, JSON.stringify(data, null, 2) + '\n')
  }
  writeFileSync(
    notes,
    (
      '## ' +
      next +
      '\n\n' +
      changes +
      '\n\n' +
      (existsSync(notes) ? readFileSync(notes, 'utf8') : '')
    ).trimEnd() + '\n',
  )
  for (const task of ['snapshot', 'typecheck', 'build', 'test']) {
    execFileSync('npm', ['run', task, '-w', 'create-adsk'], {
      stdio: 'inherit',
    })
  }
  git('add', manifest, 'package-lock.json', notes, root + '/kit-snapshot')
  git('diff', '--cached', '--check')
  git('commit', '-m', title)
  git('push', '-u', 'origin', branch)
  console.log(
    run(
      'gh',
      'pr',
      'create',
      '--base',
      'main',
      '--head',
      branch,
      '--title',
      title,
      '--body',
      'Review the version, snapshot and changelog. Merging publishes create-adsk@' +
        next +
        ' to npm.',
    ),
  )
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(error.message)
    process.exitCode = 1
  })
}
