import { mongooseAdapter } from '@payloadcms/db-mongodb'
import {
  lexicalEditor,
  BoldFeature,
  ItalicFeature,
  UnderlineFeature,
  StrikethroughFeature,
  SubscriptFeature,
  SuperscriptFeature,
  InlineCodeFeature,
  ParagraphFeature,
  HeadingFeature,
  AlignFeature,
  IndentFeature,
  UnorderedListFeature,
  OrderedListFeature,
  ChecklistFeature,
  LinkFeature,
  BlockquoteFeature,
  UploadFeature,
  HorizontalRuleFeature,
} from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { Ratgeber } from './collections/Ratgeber'
import { AuthorProfiles } from './collections/AuthorProfiles'
import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { RecruitingCampaign } from './globals/RecruitingCampaign'
import { imageConverterPlugin } from 'payload-img-convert'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    dependencies: {
      payloadImgConvertFormatSelector: {
        path: './payload/custom/FormatSelector.tsx',
        type: 'component',
      },
      payloadImgConvertImageInfoBadge: {
        path: './payload/custom/ImageInfoBadge.tsx',
        type: 'component',
      },
      payloadImgConvertResizeSelector: {
        path: './payload/custom/ResizeSelector.tsx',
        type: 'component',
      },
    },
  },

  collections: [Users, Media, AuthorProfiles, Ratgeber],
  globals: [RecruitingCampaign],

  editor: lexicalEditor({
    features: () => [
      ParagraphFeature(),
      HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
      BoldFeature(),
      ItalicFeature(),
      UnderlineFeature(),
      StrikethroughFeature(),
      SubscriptFeature(),
      SuperscriptFeature(),
      InlineCodeFeature(),
      AlignFeature(),
      IndentFeature(),
      UnorderedListFeature(),
      OrderedListFeature(),
      ChecklistFeature(),
      LinkFeature(),
      BlockquoteFeature(),
      HorizontalRuleFeature(),
      UploadFeature(),
    ],
  }),

  secret: process.env.PAYLOAD_SECRET || '',

  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },

  db: mongooseAdapter({
    url: process.env.DATABASE_URL || '',
  }),

  sharp,

  plugins: [
    imageConverterPlugin({
      collections: [Media.slug],
      defaultFormat: 'webp',
      formats: ['webp', 'avif', 'jpeg', 'png'],
      quality: 80,
      maxWidth: 1920,
      maxHeight: 1920,
      maxFileSize: 10 * 1024 * 1024,
      enableFormatSelector: true,
      enableResizeSelector: true,
      formatOptions: {
        webp: { quality: 80, effort: 4 },
        avif: { quality: 65, effort: 6 },
        jpeg: { quality: 82, progressive: true, mozjpeg: true },
      },
    }),
  ],

  serverURL:
    process.env.NEXT_PUBLIC_SERVER_URL || 'https://cms.peak-energy.gmbh',

  cors: [
    'https://peak-energy.gmbh',
    'https://www.peak-energy.gmbh',
    'http://localhost:3000',
  ],

  csrf: [
    'https://peak-energy.gmbh',
    'https://www.peak-energy.gmbh',
    'http://localhost:3000',
  ],
})
