import test from 'node:test'
import assert from 'node:assert/strict'
import { rollout, withRolloutVisuals } from './_rollout10.mjs'

const fixture = entry => entry.specs.filter(s => s.after).map(s => ({ blockType: 'tabelle', titel: s.after, id: 'existing-' + s.after }))
test('10 article specs and 29 new blocks, unique slugs', () => {
  assert.equal(rollout.length, 10)
  assert.equal(new Set(rollout.map(x => x.slug)).size, 10)
  assert.equal(rollout.reduce((sum, x) => sum + x.specs.length, 0), 29)
})
for (const entry of rollout) {
  test(entry.slug + ': preserves content, respects anchors, idempotent', () => {
    const original = fixture(entry)
    const snapshot = structuredClone(original)
    let id = 0
    const next = withRolloutVisuals(original, entry, () => 'new-' + (++id))
    assert.deepEqual(original, snapshot)
    assert.equal(next.length - original.length, entry.specs.length)
    assert.equal(next[0].blockType, 'conversion')
    for (const s of entry.specs.filter(s => s.after)) {
      const idx = next.findIndex(b => b.titel === s.after)
      assert.equal(next[idx + 1].vorlage, s.block.vorlage)
    }
    assert.deepEqual(withRolloutVisuals(next, entry), next)
    assert.deepEqual(next.filter(b => b.id.startsWith('existing-')), snapshot)
  })
  test(entry.slug + ': missing anchor blocks update', () => {
    assert.throws(() => withRolloutVisuals([{ blockType: 'text' }], entry), /Anker fehlt/)
  })
}
test('existing editorial conversion is preserved', () => {
  const entry = rollout[0]
  const existing = { blockType: 'conversion', titel: 'Eigener Funnel' }
  const next = withRolloutVisuals([existing, ...fixture(entry)], entry)
  assert.equal(next.filter(b => b.blockType === 'conversion').length, 1)
  assert.equal(next[0], existing)
})
