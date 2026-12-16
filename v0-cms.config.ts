import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    prototypes: defineCollection({
      label: 'Prototypes',
      schema: z.object({
        title: z.string().min(1),
        description: fields.textarea(),
        status: z.enum(['draft', 'published']).default('published'),
        category: z.string().default('Product concept'),
        year: z.string().default('2026'),
        tags: fields.tags().default([]),
        link: fields.url().optional(),
      }),
    }),
  },
})
