import type { CollectionEntry } from 'astro:content';

/**
 * Filter blog posts by published date and order them.
 * Change the sort order by changing the minus sign to a plus sign, or add your new logic by changing the return value.
 *
 * You have access to the post data, so you can sort by any property you want, ex. by tags or title.
 * The sort order is descending, so the newest posts are first.
 *
 * @param posts Collection of blog posts
 * @returns Collection of blog posts sorted by date
 */
export const sortBlogPosts = (
  posts: CollectionEntry<'blog'>[],
): CollectionEntry<'blog'>[] => {
  return posts.sort((a, b) => {
    return new Date(b.data.date).getTime() - new Date(a.data.date).getTime();
  });
};

/**
 * Sort blog posts by file path. This is the order that the legacy content
 * collections API returned, and the previous/next links depend on it.
 *
 * @param posts Collection of blog posts
 * @returns Collection of blog posts sorted by file path
 */
export const sortByFilePath = (
  posts: CollectionEntry<'blog'>[],
): CollectionEntry<'blog'>[] => {
  const path = (post: CollectionEntry<'blog'>) => post.filePath ?? post.id;
  return posts.sort((a, b) =>
    path(a) < path(b) ? -1 : path(a) > path(b) ? 1 : 0,
  );
};

/**
 * Exclude draft posts from the collection. If the site is built in production mode, draft posts are excluded by default.
 *
 * @param post Blog post
 * @returns True if the post is not a draft
 */
export const excludeDrafts = ({ data }: CollectionEntry<'blog'>): boolean => {
  return import.meta.env.PROD ? !data.draft : true;
};
