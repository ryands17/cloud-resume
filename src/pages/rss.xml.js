import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_METADATA } from '../consts';
import { sortByFilePath } from '../functions';

const { title, description } = SITE_METADATA;

export async function GET(context) {
  const posts = await getCollection('blog').then(sortByFilePath);
  return rss({
    title,
    description,
    site: context.site,
    items: posts.map(({ id, data: { title, summary, tags, date } }) => ({
      title,
      categories: tags.map(({ id }) => id), // TODO: add tags name in the future
      pubDate: date,
      description: summary,
      link: `/blog/${id}/`,
    })),
  });
}
