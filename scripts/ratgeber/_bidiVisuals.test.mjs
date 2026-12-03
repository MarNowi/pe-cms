import { test } from 'node:test'
import assert from 'node:assert/strict'
import { withBidirektionalesLadenVisuals } from './_bidiVisuals.mjs'

const heading = (title) => ({
  blockType: 'text',
  content: { root: { children: [{ type: 'heading', children: [{ text: title }] }] } },
})
const fixture = () => [
  heading('Die Idee: 60 kWh stehen nutzlos in der Garage'),
  heading('AC oder DC: Wo findet die Stromumwandlung statt?'),
  heading('Wirkungsgrad und Umwandlungsverluste bei V2H'),
  { blockType: 'tabelle', titel: 'V2H-Wirtschaftlichkeit bei Nutzung von überschüssigem PV-Strom' },
  { blockType: 'cta', titel: 'Bestehende Beratung' },
]

test('adds five blocks without changing any existing block', () => {
  const input = fixture()
  let counter = 0
  const next = withBidirektionalesLadenVisuals(input, () => String(++counter))
  assert.equal(next.length, input.length + 5)
  assert.deepEqual(next.map((b) => b.blockType), [
    'conversion', 'text', 'infografik', 'text', 'infografik',
    'text', 'diagramm', 'tabelle', 'rechner', 'cta',
  ])
  assert.deepEqual(next.filter((b) => !b.id), input)
  assert.equal(input.length, 5)
})

test('is idempotent and preserves editorial changes to inserted blocks', () => {
  const next = withBidirektionalesLadenVisuals(fixture(), () => 'test-id')
  const diagram = next.find((b) => b.blockType === 'diagramm')
  diagram.betriebsverbrauchW = 120
  assert.deepEqual(withBidirektionalesLadenVisuals(next), next)
})

test('refuses incomplete or ambiguous anchors and duplicated pilot blocks', () => {
  assert.throws(() => withBidirektionalesLadenVisuals(fixture().slice(1)), /Anker/)
  assert.throws(() => withBidirektionalesLadenVisuals([...fixture(), fixture()[0]]), /Anker/)
  const next = withBidirektionalesLadenVisuals(fixture(), () => 'test-id')
  assert.throws(() => withBidirektionalesLadenVisuals([...next, next[0]]), /Doppelter/)
})
