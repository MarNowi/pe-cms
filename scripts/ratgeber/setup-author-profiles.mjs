import { MongoClient } from 'mongodb'
import { resolvePayloadDbName } from './_db.mjs'

const profiles = [
  {
    slug: 'marcel-nowitzki',
    name: 'Marcel Nowitzki',
    qualification: 'Handwerksmeister',
    role: 'Mitgründer & Geschäftsführer der PEAK.Energy GmbH',
    experience: 'Meister seit 2001 · Photovoltaik-Erfahrung seit 2003',
    bio: 'Seit über 20 Jahren in der Planung und Umsetzung von Energiesystemen tätig. Schwerpunkte sind Photovoltaik, Stromspeicher, offene Systemarchitekturen und herstellerunabhängiges Energiemanagement.',
    portraitUrl: 'https://peak-energy.gmbh/images/avatars/Marcel.png',
    profileUrl: 'https://peak-energy.gmbh/team#team-marcel',
    published: true,
  },
  {
    slug: 'manfred',
    name: 'Manfred Voetmann',
    qualification: 'Elektrotechnikmeister',
    role: 'Elektrotechnik & Inbetriebnahme · PEAK.Energy GmbH',
    experience: '50 Jahre Berufserfahrung · 40 Jahre Meister',
    bio: 'Manfred verantwortet die elektrotechnische Prüfung, Netzanmeldung und Inbetriebnahme unserer Anlagen. Seine Schwerpunkte sind normgerechte elektrische Installation, Netzbetreibervorgaben sowie Messung, Prüfung und technische Dokumentation.',
    portraitUrl: 'https://peak-energy.gmbh/images/avatars/Manfred.png',
    profileUrl: 'https://peak-energy.gmbh/team#team-manfred',
    published: true,
  },
]

const apply = process.argv.includes('--apply')
const url = process.env.DATABASE_URL
if (!url) throw new Error('DATABASE_URL fehlt')

const client = new MongoClient(url)
try {
  await client.connect()
  const db = client.db(resolvePayloadDbName(url))
  const collections = new Set((await db.listCollections({}, { nameOnly: true }).toArray()).map(c => c.name))
  // Fail closed: do not create a guessed collection or write to an unexpected DB.
  if (!collections.has('ratgebers') || !collections.has('author-profiles')) {
    throw new Error('Ratgeber- oder Autoren-Collection fehlt. CMS-Schema/DB prüfen; keine Änderungen.')
  }
  const authors = db.collection('author-profiles')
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
  const candidates = await articles.find(filter, { projection: { slug: 1, kategorie: 1 } }).toArray()
  console.log(`${candidates.length} veröffentlichte Ratgeber ohne Autor.`)
  const existing = await authors.findOne({ slug: 'marcel-nowitzki' })
  if (existing && existing.published !== true) throw new Error('Marcel-Profil ist nicht freigegeben. Keine Änderungen.')
  for (const profile of profiles) {
    const old = await authors.findOne({ slug: profile.slug })
    console.log(`${profile.name}: ${old ? 'bereits vorhanden' : 'wird angelegt'}`)
  }
  if (!apply) {
    console.log('Testlauf. Keine Daten geändert. Zum Ausführen --apply übergeben.')
  } else {
    for (const profile of profiles) {
      const now = new Date()
      await authors.updateOne(
        { slug: profile.slug },
        { $setOnInsert: { ...profile, createdAt: now, updatedAt: now } },
        { upsert: true },
      )
    }
    const author = await authors.findOne({ slug: 'marcel-nowitzki', published: true })
    if (!author) throw new Error('Kein freigegebenes Marcel-Profil gefunden. Keine Artikel geändert.')
    if (candidates.length) {
      const result = await articles.updateMany(
        { ...filter, _id: { $in: candidates.map(c => c._id) } },
        { $set: { author: author._id } },
      )
      console.log(`${result.modifiedCount} Ratgeber zugeordnet. Keine weiteren Artikelfelder geändert.`)
    } else {
      console.log('Keine weiteren Ratgeber zuzuordnen.')
    }
  }
} finally {
  await client.close()
}
