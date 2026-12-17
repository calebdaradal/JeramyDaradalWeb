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
        screenshot: z.string().optional(),
        gallery: z.array(z.string()).optional(),
        logo: z.string().optional(),
        link: fields.url().optional(),
      }),
    }),
  },
})
