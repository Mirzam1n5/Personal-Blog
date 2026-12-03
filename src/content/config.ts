import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z
    .object({
      kind: z.enum(['article', 'note']).default('article'),
      title: z.string().optional(),
      date: z.coerce.date(),
      description: z.string().optional(),
      tags: z.array(z.string()).optional(),
      series: z.string().optional(),
      seriesOrder: z.number().optional(),
    })
    .refine((d) => d.kind === 'note' || Boolean(d.title), {
      message: 'articles need a title (only notes can go without one)',
      path: ['title'],
    }),
});

export const collections = { blog };
