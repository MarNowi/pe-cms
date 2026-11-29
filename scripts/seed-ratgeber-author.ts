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

    for (const profile of profiles) {
      const existing = await payload.find({
        collection: 'author-profiles',
        where: { slug: { equals: profile.slug } },
        limit: 1,
        depth: 0,
        overrideAccess: true,
      })

      if (existing.docs.length) {
        console.log(`Autorenprofil ${profile.name} existiert bereits. Keine Änderungen.`)
        continue
      }

      await payload.create({
        collection: 'author-profiles',
        overrideAccess: true,
        data: profile,
      })
      console.log(`Autorenprofil ${profile.name} angelegt.`)
    }
    console.log('Keine Artikel geändert.')
  } finally {
    await payload.destroy()
  }
}

main().catch((error: unknown) => {
  console.error(error)
  process.exitCode = 1
})
