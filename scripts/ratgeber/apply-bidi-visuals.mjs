// Default: read-only. Explicit --apply only after renderer + CMS deployment.
import { MongoClient } from 'mongodb'
import { resolvePayloadDbName } from './_db.mjs'
import { withBidirektionalesLadenVisuals } from './_bidiVisuals.mjs'

const args = process.argv.slice(2)
if (args.length > 1 || (args.length === 1 && args[0] !== '--apply')) {
  throw new Error('Aufruf: node scripts/ratgeber/apply-bidi-visuals.mjs [--apply]')
}
const apply = args[0] === '--apply'
const mongoUrl = process.env.DATABASE_URL
if (!mongoUrl) throw new Error('DATABASE_URL fehlt')
const client = new MongoClient(mongoUrl)
try {
  await client.connect()
  const col = client.db(resolvePayloadDbName(mongoUrl)).collection('ratgebers')
  const filter = { slug: 'bidirektionales-laden', kategorie: 'wallbox', status: 'veroeffentlicht' }
  const docs = await col.find(filter).limit(2).toArray()
  if (docs.length !== 1) throw new Error('Genau ein veröffentlichter Pilotartikel erforderlich')
  const old = docs[0]
  const next = withBidirektionalesLadenVisuals(old.inhalt)
  const added = next.length - old.inhalt.length
  console.log((apply ? 'Apply' : 'Dry run') + ': ' + added + ' neue Blöcke')
  if (added && apply) {
    // Optimistic concurrency: don't overwrite changes made during this run.
    const result = await col.updateOne(
      { ...filter, _id: old._id, inhalt: old.inhalt },
      { $set: { inhalt: next, updatedAt: new Date() } },
    )
    if (result.modifiedCount !== 1) throw new Error('Artikel wurde parallel geändert – erneut prüfen')
    console.log('Pilotblöcke ergänzt; alle anderen Artikelfelder unverändert.')
  } else if (added) {
    console.log('Keine Änderung. --apply erst nach Freigabe und Deploy ausführen.')
  } else {
    console.log('Alle Pilotblöcke vorhanden; keine Änderung.')
  }
} finally {
  await client.close()
}
