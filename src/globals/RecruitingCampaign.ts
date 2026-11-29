import type { GlobalConfig } from 'payload'

export const RecruitingCampaign: GlobalConfig = {
  slug: 'recruiting-campaign',
  label: 'Recruiting-Kampagne',
  access: {
    read: () => true,
    update: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'enabled', label: 'Einblendung aktiv', type: 'checkbox', defaultValue: false },
    { name: 'campaignId', label: 'Kampagnen-ID', type: 'text', required: true, defaultValue: 'sales-2026', maxLength: 64, admin: { description: 'Bei einer neuen Kampagne ändern, damit frühere Schließungen nicht übernommen werden.' } },
    { name: 'kicker', type: 'text', required: true, defaultValue: 'WE ARE HIRING — KALKAR', maxLength: 80 },
    { name: 'headline', type: 'text', required: true, defaultValue: 'Deine Energie. Unsere Zukunft.', maxLength: 100 },
    { name: 'intro', type: 'textarea', required: true, defaultValue: 'Wir bauen nicht nur Energieanlagen. Wir verändern, wie Menschen Energie nutzen.', maxLength: 220 },
    { name: 'role', label: 'Stellenbezeichnung', type: 'text', required: true, defaultValue: 'Sales Manager (m/w/d)', maxLength: 100 },
    { name: 'specialty', type: 'text', required: true, defaultValue: 'Photovoltaik · Stromspeicher · Energielösungen', maxLength: 120 },
    { name: 'location', type: 'text', required: true, defaultValue: 'Kalkar / Niederrhein', maxLength: 80 },
    { name: 'employment', type: 'text', required: true, defaultValue: 'Vollzeit', maxLength: 60 },
    { name: 'description', type: 'textarea', required: true, defaultValue: 'Wir suchen Menschen, die nicht einfach verkaufen, sondern Kunden mit ehrlicher Beratung und intelligenten Energielösungen begeistern.', maxLength: 280 },
    { name: 'cta', type: 'text', required: true, defaultValue: 'Teil von PEAK werden', maxLength: 60 },
    { name: 'href', label: 'Karriere-Link', type: 'text', required: true, defaultValue: '/karriere/sales', maxLength: 120,
      validate: (value: unknown) => typeof value === 'string' && /^\/karriere(?:\/[a-z0-9-]+)*\/?$/.test(value) ? true : 'Bitte einen internen Karriere-Link eingeben.' },
  ],
}
