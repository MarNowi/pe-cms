import type { Access, CollectionConfig, Where } from 'payload'
import { RATGEBER_CLUSTERS, isClusterOfKategorie } from '../../scripts/ratgeber/_clusters.mjs'

function formatSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

// Slugs, unter denen das Frontend (MarNowi/pe) statische Seiten ausliefert.
// Ein veröffentlichter Artikel mit gleichem Slug in dieser Kategorie wäre nie
// erreichbar, weil Next.js die statische Route bevorzugt.
const RESERVED_SLUGS: Record<string, string[]> = {
  solaranlage: ['aiko-solarmodule', 'pv-anlage-finanzieren'],
  repowering: [
    'diagnose-check',
    'entsorgung-recycling',
    'hems-monitoring',
    'komponenten-tausch',
    'notstrom-backup',
    'rueckbau-montage',
    'speicher-nachruesten',
    'wirtschaftlichkeit-eeg',
  ],
}

function extractText(value: unknown): string {
  if (!value) return ''

  if (typeof value === 'string') return value

  if (Array.isArray(value)) {
    return value.map(extractText).join(' ')
  }

  if (typeof value === 'object') {
    return Object.values(value as Record<string, unknown>)
      .map(extractText)
      .join(' ')
  }

  return ''
}

function cleanZusammenfassung(value: unknown) {
  if (!Array.isArray(value)) return []

  return value.filter((item) => {
    if (!item || typeof item !== 'object') return false
    const entry = item as Record<string, unknown>
    return entry.punkt != null
  })
}

function cleanFaq(value: unknown) {
  if (!Array.isArray(value)) return []

  return value.filter((item) => {
    if (!item || typeof item !== 'object') return false

    const faq = item as Record<string, unknown>

    return (
      typeof faq.frage === 'string' &&
      faq.frage.trim().length > 0 &&
      typeof faq.antwort === 'string' &&
      faq.antwort.trim().length > 0
    )
  })
}

function cleanZeilen(value: unknown) {
  if (!Array.isArray(value)) return []

  return value.filter((row) => {
    if (!row || typeof row !== 'object') return false

    const entry = row as Record<string, unknown>

    return typeof entry.spalte1 === 'string' && entry.spalte1.trim().length > 0
  })
}

function cleanInhalt(value: unknown) {
  if (!Array.isArray(value)) return []

  return value
    .filter((block) => {
      if (!block || typeof block !== 'object') return false

      const entry = block as Record<string, unknown>

      return typeof entry.blockType === 'string' && entry.blockType.trim().length > 0
    })
    .map((block) => {
      const entry = block as Record<string, unknown>

      if (entry.blockType === 'tabelle') {
        return {
          ...entry,
          zeilen: cleanZeilen(entry.zeilen),
        }
      }

      return entry
    })
}

function sanitizeRatgeberData(data: Record<string, any>) {
  data.zusammenfassung = cleanZusammenfassung(data.zusammenfassung)
  data.inhalt = cleanInhalt(data.inhalt)
  data.faq = cleanFaq(data.faq)
  return data
}

function estimateReadingTime(data: Record<string, any>): number {
  const parts: string[] = []

  if (data?.titel) parts.push(String(data.titel))
  if (data?.teaser) parts.push(String(data.teaser))

  const zusammenfassung = cleanZusammenfassung(data?.zusammenfassung)
  for (const item of zusammenfassung) {
    const entry = item as Record<string, unknown>
    if (entry?.punkt) parts.push(extractText(entry.punkt))
  }

  const inhalt = cleanInhalt(data?.inhalt)
  for (const block of inhalt) {
    parts.push(extractText(block))
  }

  const text = parts.join(' ').replace(/\s+/g, ' ').trim()
  const words = text ? text.split(' ').length : 0

  return Math.max(1, Math.ceil(words / 180))
}

const publicRatgeberRead: Access = ({ req }) => {
  if (req.user) return true

  const now = new Date().toISOString()

  const where: Where = {
    and: [
      {
        status: {
          equals: 'veroeffentlicht',
        },
      },
      {
        or: [
          {
            publishedAt: {
              less_than_equal: now,
            },
          },
          {
            publishedAt: {
              exists: false,
            },
          },
          {
            publishedAt: {
              equals: null,
            },
          },
        ],
      },
    ],
  }

  return where
}

export const Ratgeber: CollectionConfig = {
  slug: 'ratgeber',
  access: {
    read: publicRatgeberRead,
    create: ({ req }) => !!req.user,
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user,
    readVersions: ({ req }) => !!req.user,
  },
  admin: {
    useAsTitle: 'titel',
    defaultColumns: ['titel', 'kategorie', 'cluster', 'status', 'publishedAt', 'updatedAt'],
  },
  // versions: {
  //   drafts: true,
  // },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'titel',
          label: 'Titel',
          type: 'text',
          required: true,
          admin: {
            width: '70%',
          },
        },
        {
          name: 'slug',
          label: 'Slug',
          type: 'text',
          required: true,
          unique: true,
          index: true,
          admin: {
            width: '30%',
            description: 'z. B. kosten-solaranlage-einfamilienhaus (ohne Produktpräfix)',
          },
          validate: (value: unknown, { data }: { data?: Record<string, unknown> }) => {
            const kategorie = typeof data?.kategorie === 'string' ? data.kategorie : ''
            const slug = typeof value === 'string' ? formatSlug(value) : ''

            if (
              data?.status === 'veroeffentlicht' &&
              RESERVED_SLUGS[kategorie]?.includes(slug)
            ) {
              return `/${kategorie}/${slug} ist eine statische Seite im Frontend. Bitte einen anderen Slug wählen.`
            }

            return true
          },
          hooks: {
            beforeValidate: [
              ({ value, data }) => {
                if (typeof value === 'string' && value.trim()) {
                  return formatSlug(value)
                }

                if (data?.titel) {
                  return formatSlug(String(data.titel))
                }

                return value
              },
            ],
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'kategorie',
          label: 'Kategorie',
          type: 'select',
          options: [
            { label: 'Solaranlage', value: 'solaranlage' },
            { label: 'Stromspeicher', value: 'stromspeicher' },
            { label: 'Wallbox', value: 'wallbox' },
            { label: 'Wärmepumpe', value: 'waermepumpe' },
            { label: 'Repowering', value: 'repowering' },
            { label: 'Strom & Energiemanagement', value: 'strom-energiemanagement' },
          ],
          required: true,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'lesezeit',
          label: 'Lesezeit',
          type: 'number',
          min: 1,
          admin: {
            width: '25%',
            description: 'Minuten. Wird automatisch vorbelegt.',
          },
        },
        {
          name: 'publishedAt',
          label: 'Veröffentlichen am',
          type: 'date',
          admin: {
            width: '25%',
            description:
              'Liegt der Zeitpunkt in der Zukunft, bleibt der Artikel öffentlich unsichtbar und wird automatisch ab diesem Zeitpunkt ausgeliefert.',
            date: {
              pickerAppearance: 'dayAndTime',
              displayFormat: 'dd.MM.yyyy HH:mm',
            },
          },
        },
      ],
    },
    {
      name: 'cluster',
      label: 'Themen-Cluster',
      type: 'select',
      options: RATGEBER_CLUSTERS.map(({ value, label }) => ({ value, label })),
      filterOptions: ({ data, options }) =>
        options.filter((option) =>
          isClusterOfKategorie(typeof option === 'string' ? option : option.value, data?.kategorie),
        ),
      admin: {
        width: '50%',
        description:
          'Unterthema innerhalb der Kategorie. Bestimmt, unter welcher Überschrift der Artikel auf der Themenseite erscheint. Pflicht für veröffentlichte Artikel.',
      },
      validate: (value: unknown, { data }: { data?: Record<string, unknown> }) => {
        if (data?.status !== 'veroeffentlicht') return true
        if (typeof value !== 'string' || !value) {
          return 'Veröffentlichte Artikel brauchen einen Themen-Cluster.'
        }
        if (!isClusterOfKategorie(value, data?.kategorie)) {
          return 'Der Cluster gehört zu einer anderen Kategorie.'
        }
        return true
      },
    },
    {
      name: 'author',
      label: 'Fachautor',
      type: 'relationship',
      relationTo: 'author-profiles',
      filterOptions: { published: { equals: true } },
      admin: {
        position: 'sidebar',
        description: 'Nur zuordnen, wenn die Person die fachliche Verantwortung für den Artikel übernimmt.',
      },
    },
    {
      name: 'reviewedBy',
      label: 'Fachlich geprüft durch',
      type: 'relationship',
      relationTo: 'author-profiles',
      filterOptions: { published: { equals: true } },
      admin: {
        position: 'sidebar',
        description: 'Optional. Nur nach tatsächlich erfolgter fachlicher Prüfung eintragen.',
      },
    },
    {
      name: 'teaser',
      label: 'Kurzbeschreibung / Teaser',
      type: 'textarea',
      required: true,
      maxLength: 420,
      admin: {
        description: 'Für Listen, Vorschauen und als Fallback für SEO.',
      },
    },
    {
      name: 'titelbild',
      label: 'Titelbild',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'zusammenfassung',
      type: 'array',
      label: 'Das Wesentliche in Kürze',
      fields: [
        {
          name: 'punkt',
          label: 'Punkt',
          type: 'richText',
        },
      ],
    },
    {
      name: 'inhalt',
      label: 'Inhalt',
      type: 'blocks',
      blocks: [
        {
          slug: 'text',
          labels: { singular: 'Text', plural: 'Texte' },
          fields: [{ name: 'content', label: 'Inhalt', type: 'richText', required: true }],
        },
        {
          slug: 'tipp',
          labels: { singular: 'Tipp-Box', plural: 'Tipp-Boxen' },
          fields: [
            { name: 'titel', label: 'Titel', type: 'text' },
            { name: 'content', label: 'Inhalt', type: 'richText', required: true },
          ],
        },
        {
          slug: 'hinweis',
          labels: { singular: 'Hinweis-Box', plural: 'Hinweis-Boxen' },
          fields: [
            { name: 'titel', label: 'Titel', type: 'text' },
            { name: 'content', label: 'Inhalt', type: 'richText', required: true },
          ],
        },
        {
          slug: 'tabelle',
          labels: { singular: 'Tabelle', plural: 'Tabellen' },
          fields: [
            { name: 'titel', label: 'Titel', type: 'text' },
            {
              name: 'zeilen',
              label: 'Zeilen',
              type: 'array',
              fields: [
                { name: 'spalte1', label: 'Spalte 1', type: 'text', required: true },
                { name: 'spalte2', label: 'Spalte 2', type: 'text', required: true },
                { name: 'spalte3', label: 'Spalte 3', type: 'text' },
              ],
            },
          ],
        },
        {
          slug: 'bild',
          labels: { singular: 'Bild', plural: 'Bilder' },
          fields: [
            { name: 'bild', label: 'Bild', type: 'upload', relationTo: 'media', required: true },
            { name: 'beschriftung', label: 'Beschriftung', type: 'text' },
          ],
        },
        // Ratgeber 2.0: rein deklarative, optional einsetzbare Bausteine.
        // Erst nach Freigabe des Website-Renderers in veröffentlichten Artikeln einsetzen.
        {
          slug: 'conversion',
          labels: { singular: 'Beratungs-Funnel', plural: 'Beratungs-Funnel' },
          fields: [
            { name: 'titel', label: 'Titel', type: 'text', required: true, maxLength: 100 },
            { name: 'text', label: 'Einleitung', type: 'textarea', maxLength: 420 },
            {
              name: 'ziel',
              label: 'Ziel (Website ordnet die Route zu)',
              type: 'select',
              required: true,
              options: [
                { label: 'Unabhängigkeitsrechner', value: 'unabhaengigkeitsrechner' },
                { label: 'PV-Beratung', value: 'solaranlage' },
                { label: 'Speicherberatung', value: 'stromspeicher' },
                { label: 'Wallbox-Beratung', value: 'wallbox' },
                { label: 'Wärmepumpenberatung', value: 'waermepumpe' },
                { label: 'Gewerbeberatung', value: 'gewerbe' },
              ],
            },
            { name: 'buttonText', label: 'Button-Text', type: 'text', required: true, maxLength: 60 },
            {
              name: 'vertrauen',
              label: 'Vertrauenshinweise anzeigen',
              type: 'checkbox',
              defaultValue: false,
              admin: { description: 'Nur tatsächlich für die jeweilige Leistung geltende Hinweise anzeigen.' },
            },
          ],
        },
        {
          slug: 'infografik',
          labels: { singular: 'Technische Infografik', plural: 'Technische Infografiken' },
          fields: [
            { name: 'titel', label: 'Titel', type: 'text', required: true, maxLength: 120 },
            {
              name: 'vorlage',
              label: 'Grafikvorlage (zentral im Frontend)',
              type: 'select',
              required: true,
              options: [
                { label: 'V2L, V2H und V2G', value: 'v2l-v2h-v2g' },
                { label: 'Bidirektionales Laden: AC und DC', value: 'bidi-ac-dc' },
                { label: 'Dynamischer Tarif: Eigenstrom und Flexibilität', value: 'tarif-flex' },
                { label: 'PV-Überschussladen: Energiefluss', value: 'pv-ladefluss' },
                { label: 'Messkonzept 8: Zählerkaskade', value: 'mk8-kaskade' },
                { label: 'Wallbox: Ladephasen', value: 'ladephasen-technik' },
                { label: 'PV-Anlage: Kostenbestandteile', value: 'pv-kosten' },
                { label: 'Wärmepumpe und PV: System', value: 'wp-pv-system' },
                { label: 'Peak Shaving: Energiefluss', value: 'peak-shaving-fluss' },
                { label: 'PV-Anlage: Erträge und Kosten', value: 'pv-erloese' },
                { label: 'PV-Anlage: Auslegung', value: 'pv-auslegung' },
                { label: 'Batteriespeicher: Standortprüfung', value: 'speicher-standort' },
              ],
            },
            { name: 'erklaerung', label: 'Textalternative / Erklärung', type: 'textarea', required: true, maxLength: 1200 },
            { name: 'quelle', label: 'Quellen- / Modellhinweis', type: 'textarea', maxLength: 500 },
          ],
        },
        {
          slug: 'diagramm',
          labels: { singular: 'Interaktives Diagramm', plural: 'Interaktive Diagramme' },
          fields: [
            { name: 'titel', label: 'Titel', type: 'text', required: true, maxLength: 120 },
            {
              name: 'vorlage',
              label: 'Diagrammvorlage',
              type: 'select',
              required: true,
              options: [
                { label: 'V2H: Teillast und Verluste', value: 'v2h-teillast' },
                { label: 'Tarif: Verschiebbarer Netzbezug', value: 'tarif-verschiebung' },
                { label: 'Wallbox: Ladephasen und Mindestleistung', value: 'ladephasen' },
                { label: 'MK8: Tarifkostenvergleich', value: 'mk8-kosten' },
                { label: 'PV: Amortisation', value: 'pv-amortisation' },
                { label: '15 kWp PV: Amortisation', value: 'pv-amortisation-15' },
                { label: 'Wärmepumpe: PV-Deckung', value: 'wp-pv-anteil' },
                { label: 'Gewerbe: Lastspitzenkappung', value: 'peak-shaving' },
                { label: 'PV: Dachflächenmodell', value: 'pv-dachflaeche' },
              ],
            },
            { name: 'betriebsverbrauchW', label: 'Angenommener zusätzlicher Betriebsverbrauch (W)', type: 'number', min: 0, max: 500, defaultValue: 100, admin: { condition: (_data, siblingData) => siblingData?.vorlage === 'v2h-teillast' } },
            { name: 'erklaerung', label: 'Textalternative / Annahmen', type: 'textarea', required: true, maxLength: 1200 },
          ],
        },
        {
          slug: 'rechner',
          labels: { singular: 'Interaktiver Rechner', plural: 'Interaktive Rechner' },
          fields: [
            { name: 'titel', label: 'Titel', type: 'text', required: true, maxLength: 120 },
            {
              name: 'vorlage',
              label: 'Rechnervorlage',
              type: 'select',
              required: true,
              options: [
                { label: 'V2H: Wirtschaftlichkeit', value: 'v2h-wirtschaftlichkeit' },
                { label: 'MiSpeL: Wirtschaftlichkeit (Szenario)', value: 'mispel-wirtschaftlichkeit' },
              ],
            },
            { name: 'mehrinvestitionEuro', label: 'Mehrinvestition (Euro)', type: 'number', required: true, min: 0, max: 50000, defaultValue: 3000, admin: { condition: (_, siblingData) => siblingData?.vorlage === 'v2h-wirtschaftlichkeit' } },
            { name: 'nutzenergieKwhJahr', label: 'Zusätzlich im Haus genutzte Energie (kWh/Jahr)', type: 'number', required: true, min: 0, max: 20000, defaultValue: 1500, admin: { condition: (_, siblingData) => siblingData?.vorlage === 'v2h-wirtschaftlichkeit' } },
            { name: 'wirkungsgradProzent', label: 'Gesamtwirkungsgrad (%)', type: 'number', required: true, min: 1, max: 100, defaultValue: 80, admin: { condition: (_, siblingData) => siblingData?.vorlage === 'v2h-wirtschaftlichkeit' } },
            { name: 'strompreisCent', label: 'Vermiedener Strombezug (ct/kWh)', type: 'number', required: true, min: 0, max: 100, defaultValue: 35, admin: { condition: (_, siblingData) => siblingData?.vorlage === 'v2h-wirtschaftlichkeit' } },
            { name: 'einspeiseverguetungCent', label: 'Entgangene Einspeisevergütung (ct/kWh)', type: 'number', required: true, min: 0, max: 100, defaultValue: 8, admin: { condition: (_, siblingData) => siblingData?.vorlage === 'v2h-wirtschaftlichkeit' } },
            { name: 'erklaerung', label: 'Annahmen und Grenzen', type: 'textarea', required: true, maxLength: 1200 },
          ],
        },
        {
          slug: 'cta',
          labels: { singular: 'Call-to-Action', plural: 'Call-to-Actions' },
          fields: [
            { name: 'titel', label: 'Titel', type: 'text', required: true },
            { name: 'text', label: 'Text', type: 'textarea' },
            {
              name: 'buttonText',
              label: 'Button Text',
              type: 'text',
              defaultValue: 'Jetzt Angebot anfragen',
            },
            {
              name: 'buttonLink',
              label: 'Button Link',
              type: 'text',
              defaultValue: '/kontakt',
            },
          ],
        },
      ],
    },
    {
      name: 'faq',
      label: 'FAQ',
      type: 'array',
      fields: [
        {
          name: 'frage',
          label: 'Frage',
          type: 'text',
          required: true,
        },
        {
          name: 'antwort',
          label: 'Antwort',
          type: 'textarea',
          required: true,
        },
      ],
    },
    {
      name: 'relatedArticles',
      label: 'Verwandte Artikel',
      type: 'relationship',
      relationTo: 'ratgeber',
      hasMany: true,
      admin: {
        allowCreate: false,
      },
    },
    {
      name: 'seo',
      label: 'SEO',
      type: 'group',
      fields: [
        { name: 'metaTitle', label: 'Meta Title', type: 'text' },
        { name: 'metaDescription', label: 'Meta Description', type: 'textarea' },
      ],
    },
    {
      name: 'status',
      label: 'Status',
      type: 'select',
      defaultValue: 'entwurf',
      options: [
        { label: 'Entwurf', value: 'entwurf' },
        { label: 'Veröffentlicht', value: 'veroeffentlicht' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
  ],
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (!data) return data

        sanitizeRatgeberData(data)

        if (!data.slug && data.titel) {
          data.slug = formatSlug(String(data.titel))
        }

        if (!data.lesezeit) {
          data.lesezeit = estimateReadingTime(data)
        }

        return data
      },
    ],
    beforeChange: [
      ({ data, originalDoc }) => {
        if (!data) return data

        sanitizeRatgeberData(data)

        if (data.status === 'veroeffentlicht' && !data.publishedAt) {
          data.publishedAt = originalDoc?.publishedAt || new Date().toISOString()
        }

        if (!data.lesezeit) {
          data.lesezeit = estimateReadingTime(data)
        }

        return data
      },
    ],
  },
}
