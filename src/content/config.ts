import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    tags: z.array(z.string()).optional(),
    // Optional: group posts into an ordered series.
    // `series` is a free-form name shared by every post in the series (also used to build the series URL, so keep it slug-friendly).
    // `seriesOrder` sets position within the series (1, 2, 3...). If omitted, falls back to date order.
    series: z.string().optional(),
    seriesOrder: z.number().optional(),
  }),
});

export const collections = { blog };