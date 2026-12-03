import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { isNote, byDateDesc, formatNoteDate, plainExcerpt } from '../utils/notes';

export async function GET(context) {
  const posts = (await getCollection('blog')).sort(byDateDesc);

  return rss({
    title: 'Mirzam',
    description: 'Programming things I guess.',
    site: context.site,
    stylesheet: '/rss-style.xsl',
    items: posts.map((post) => {
      if (isNote(post)) {
        const preview = plainExcerpt(post.body, 70) || formatNoteDate(post.data.date);
        return {
          title: preview,
          description: post.data.description ?? plainExcerpt(post.body, 400),
          pubDate: post.data.date,
          link: `/blog/${post.slug}/`,
          categories: ['note', ...(post.data.tags ?? [])],
        };
      }
      return {
        title: post.data.title,
        description: post.data.description ?? '',
        pubDate: post.data.date,
        link: `/blog/${post.slug}/`,
        categories: post.data.tags ?? [],
      };
    }),
    customData: `<language>en-us</language>`,
  });
}
