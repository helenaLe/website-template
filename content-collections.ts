import { defineCollection, defineConfig } from '@content-collections/core'
import { compileMarkdown } from '@content-collections/markdown'
import { z } from 'zod'

const events = defineCollection({
  name: 'events',
  directory: 'src/content/events',
  include: '**/*.md',
  schema: z.object({
    title: z.string(),
    date: z.string(),
    locale: z.enum(['de', 'en']),
    location: z.string().optional(),
    description: z.string().optional(),
    content: z.string(),
  }),
  transform: async (doc, ctx) => {
    const html = await compileMarkdown(ctx, doc)
    const slug = doc._meta.fileName.replace(/\.md$/, '')
    return { ...doc, html, slug }
  },
})

const posts = defineCollection({
  name: 'posts',
  directory: 'src/content/posts',
  include: '**/*.md',
  schema: z.object({
    title: z.string(),
    date: z.string(),
    locale: z.enum(['de', 'en']),
    excerpt: z.string().optional(),
    author: z.string().optional(),
    tags: z.array(z.string()).optional(),
    gallery: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
          caption: z.string().optional(),
        }),
      )
      .optional(),
    content: z.string(),
  }),
  transform: async (doc, ctx) => {
    const html = await compileMarkdown(ctx, doc)
    const slug = doc._meta.fileName.replace(/\.md$/, '')
    return { ...doc, html, slug }
  },
})

export default defineConfig({
  content: [events, posts],
})
