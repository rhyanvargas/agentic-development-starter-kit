import test from 'node:test'
import assert from 'node:assert/strict'
import { bump, suggest, validateRelease } from '../scripts/release.mjs'

test('version increments reset lower parts and reject invalid input', () => {
  assert.deepEqual(
    ['patch', 'minor', 'major'].map((level) => bump('1.9.9', level)),
    ['1.9.10', '1.10.0', '2.0.0'],
  )
  assert.throws(() => bump('0.4.0', 'latest'))
  assert.throws(() => bump('0.4.0-beta', 'minor'))
})
test('breaking changes take priority over features and fixes', () => {
  assert.equal(suggest('fix: typo'), 'patch')
  assert.equal(suggest('fix: typo\nfeat(cli): new pack'), 'minor')
  assert.equal(suggest('feat: tool\nfix(api)!: remove'), 'major')
  assert.equal(suggest('feat: tool\n\nBREAKING CHANGE: removed'), 'major')
})
test('require a matching release PR, changelog and lockfile with a single increment', () => {
  const args = [
    '0.4.0',
    '0.5.0',
    '0.5.0',
    'release/create-adsk-v0.5.0',
    '## 0.5.0',
  ]
  validateRelease(...args)
  for (const [i, invalid] of [
    '0.5.0',
    '0.7.0',
    '0.4.0',
    'feature',
    '## 0.4.0',
  ].entries()) {
    const copy = [...args]
    copy[i] = invalid
    assert.throws(() => validateRelease(...copy))
  }
})
