import 'dotenv/config'
import { MongoClient } from 'mongodb'
import { resolvePayloadDbName } from './ratgeber/_db.mjs'

// Explicit, one-time editorial backfill. Native update deliberately bypasses
// article hooks so text, SEO fields and historical timestamps stay untouched.
const apply = process.argv.includes('--apply')
const url = process.env.DATABASE_URL
if (!url) throw new Error('DATABASE_URL fehlt')

const client = new MongoClient(url)
try {
  await client.connect()
  const db = client.db(resolvePayloadDbName(url))
  const profiles = await db.listCollections({ name: 'author-profiles' }, { nameOnly: true }).toArray()
  if (profiles.length !== 1) throw new Error('Autoren-Collection fehlt. CMS zuerst deployen und Profile anlegen.')
  const author = await db.collection('author-profiles').findOne({
    slug: 'marcel-nowitzki',
    published: true,
  })
  if (!author) throw new Error('Freigegebenes Autorenprofil fehlt. Zuerst Seed ausführen.')

  const articles = db.collection('ratgebers')
  const filter = {
    status: 'veroeffentlicht',
    $and: [
      { $or: [{ author: { $exists: false } }, { author: null }] },
      { $or: [
        { publishedAt: { $lte: new Date() } },
        { publishedAt: { $exists: false } },
        { publishedAt: null },
      ] },
    ],
  }
  const candidates = await articles.find(filter, { projection: { slug: 1, kategorie: 1, titel: 1 } }).toArray()
  console.log(`${candidates.length} veröffentlichte Ratgeber ohne Autor.`)
  console.table(candidates.map(({ slug, kategorie, titel }) => ({ kategorie, slug, titel })))
  if (apply && candidates.length) {
    const result = await articles.updateMany(
      { ...filter, _id: { $in: candidates.map(({ _id }) => _id) } },
      { $set: { author: author._id } },
    )
    console.log(`${result.modifiedCount} Autoren zugeordnet. Keine weiteren Felder geändert.`)
  } else {
    console.log('Keine Daten geändert. Für die Zuordnung --apply übergeben.')
  }
} finally {
  await client.close()
}
