import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

async function main() {
  if (!process.argv.includes('--apply')) {
    throw new Error('Keine Daten geändert. Zum Anlegen bewusst --apply übergeben.')
  }
  if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) {
    throw new Error('DATABASE_URL und PAYLOAD_SECRET müssen gesetzt sein.')
  }

  const payload = await getPayload({ config })
  try {
    const slug = 'marcel-nowitzki'
    const existing = await payload.find({
      collection: 'author-profiles',
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })

    if (existing.docs.length) {
      console.log('Autorenprofil existiert bereits. Keine Änderungen.')
      return
    }

    await payload.create({
      collection: 'author-profiles',
      overrideAccess: true,
      data: {
        slug,
        name: 'Marcel Nowitzki',
        qualification: 'Handwerksmeister',
        role: 'Mitgründer & Geschäftsführer der PEAK.Energy GmbH',
        experience: 'Meister seit 2001 · Photovoltaik-Erfahrung seit 2003',
        bio: 'Seit über 20 Jahren in der Planung und Umsetzung von Energiesystemen tätig. Schwerpunkte sind Photovoltaik, Stromspeicher, offene Systemarchitekturen und herstellerunabhängiges Energiemanagement.',
        portraitUrl: 'https://peak-energy.gmbh/images/avatars/Marcel.png',
        profileUrl: 'https://peak-energy.gmbh/team',
        published: true,
      },
    })
    console.log('Autorenprofil angelegt. Keine Artikel geändert.')
  } finally {
    await payload.destroy()
  }
}

main().catch((error: unknown) => {
  console.error(error)
  process.exitCode = 1
})
