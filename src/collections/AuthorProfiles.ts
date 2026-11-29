import type { CollectionConfig } from 'payload'

export const AuthorProfiles: CollectionConfig = {
  slug: 'author-profiles',
  labels: { singular: 'Autorenprofil', plural: 'Autorenprofile' },
  access: {
    read: ({ req }) => req.user ? true : { published: { equals: true } },
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'qualification', 'role', 'published'],
  },
  fields: [
    { name: 'name', label: 'Name', type: 'text', required: true },
    {
      name: 'slug',
      label: 'Profilkennung',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      validate: (value: unknown) =>
        typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
          ? true
          : 'Bitte eine Kennung aus Kleinbuchstaben, Ziffern und Bindestrichen verwenden.',
    },
    { name: 'qualification', label: 'Qualifikation', type: 'text', required: true },
    { name: 'role', label: 'Funktion', type: 'text' },
    { name: 'experience', label: 'Berufserfahrung', type: 'text' },
    { name: 'bio', label: 'Kurzprofil', type: 'textarea' },
    { name: 'portrait', label: 'Profilfoto (CMS-Medien)', type: 'upload', relationTo: 'media' },
    {
      name: 'portraitUrl',
      label: 'Alternatives Profilfoto (Website)',
      type: 'text',
      admin: { description: 'Nur HTTPS-URLs; ein CMS-Profilfoto hat Vorrang.' },
      validate: (value: unknown) => {
        if (!value) return true
        try {
          return typeof value === 'string' && new URL(value).protocol === 'https:'
            ? true
            : 'Bitte eine gültige HTTPS-URL eintragen.'
        } catch {
          return 'Bitte eine gültige HTTPS-URL eintragen.'
        }
      },
    },
    {
      name: 'profileUrl',
      label: 'Link zum Teamprofil',
      type: 'text',
      validate: (value: unknown) => {
        if (!value) return true
        try {
          return typeof value === 'string' && new URL(value).protocol === 'https:'
            ? true
            : 'Bitte eine gültige HTTPS-URL eintragen.'
        } catch {
          return 'Bitte eine gültige HTTPS-URL eintragen.'
        }
      },
    },
    {
      name: 'published',
      label: 'Öffentlich freigegeben',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
  ],
}
