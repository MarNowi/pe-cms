// Deploy website renderer FIRST, then CMS schema. Default is read-only.
import { MongoClient } from 'mongodb'
import { resolvePayloadDbName } from './_db.mjs'
import { rollout, withRolloutVisuals } from './_rollout10.mjs'

const args = process.argv.slice(2)
if (args.length > 1 || (args.length === 1 && args[0] !== '--apply')) {
  throw new Error('Aufruf: node scripts/ratgeber/apply-rollout10-visuals.mjs [--apply]')
}
const apply = args[0] === '--apply'
const mongoUrl = process.env.DATABASE_URL
if (!mongoUrl) throw new Error('DATABASE_URL fehlt')
const client = new MongoClient(mongoUrl)
try {
  await client.connect()
  const col = client.db(resolvePayloadDbName(mongoUrl)).collection('ratgebers')
  const plans = []
  const errors = []
  // Validate ALL documents and anchors before the first write.
  for (const entry of rollout) {
    try {
      const filter = { slug: entry.slug, kategorie: entry.kategorie, status: 'veroeffentlicht' }
      const docs = await col.find(filter).limit(2).toArray()
      if (docs.length !== 1) throw new Error('Genau ein veröffentlichter Artikel erforderlich: ' + entry.slug)
      const old = docs[0]
      const next = withRolloutVisuals(old.inhalt, entry)
      plans.push({ filter, old, next, added: next.length - old.inhalt.length })
    } catch (error) {
      errors.push({ slug: entry.slug, fehler: error.message })
    }
  }
  console.table(plans.map(p => ({ slug: p.filter.slug, neu: p.added })))
  if (errors.length) {
    console.table(errors)
    throw new Error('Preflight fehlgeschlagen – keine Artikel geändert.')
  }
  const total = plans.reduce((sum, p) => sum + p.added, 0)
  console.log((apply ? 'Apply' : 'Dry run') + ': ' + plans.length + ' Artikel, ' + total + ' neue Blöcke')
  if (apply) {
    for (const p of plans) {
      if (!p.added) continue
      const result = await col.updateOne(
        { ...p.filter, _id: p.old._id, inhalt: p.old.inhalt },
        { $set: { inhalt: p.next, updatedAt: new Date() } },
      )
      if (result.modifiedCount !== 1) throw new Error('Konflikt bei ' + p.filter.slug + ' – vorherige Artikel können bereits ergänzt sein. Dry-run wiederholen.')
      console.log('Ergänzt: ' + p.filter.slug)
    }
  } else console.log('Keine Änderung. --apply erst nach Renderer-/CMS-Deploy, Backup und Freigabe ausführen.')
} finally {
  await client.close()
}
