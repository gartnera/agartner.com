import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime() || a.data.title.localeCompare(b.data.title),
  );
}

export const postUrl = (post: Post) => `/blog/${post.id}/`;

export interface Tag {
  slug: string;
  label: string;
  posts: Post[];
}

export const tagSlug = (tag: string) => tag.trim().toLowerCase().replace(/\s+/g, '-');
export const tagLabel = (tag: string) => tag.replace(/\b\w/g, (c) => c.toUpperCase());
export const tagUrl = (tag: string) => `/tags/${tagSlug(tag)}/`;

export async function getTags(): Promise<Tag[]> {
  const tags = new Map<string, Tag>();
  for (const post of await getPosts()) {
    for (const name of post.data.tags) {
      const slug = tagSlug(name);
      const tag = tags.get(slug) ?? { slug, label: tagLabel(name), posts: [] };
      tag.posts.push(post);
      tags.set(slug, tag);
    }
  }
  return [...tags.values()].sort((a, b) => a.label.localeCompare(b.label));
}

/** Reduces a post's MDX source to plain prose, keeping paragraph breaks. */
function toPlainText(source: string): string {
  return source
    .replace(/^import .*$/gm, '')
    .replace(/^```.*$/gm, '')
    .replace(/<\/?[A-Za-z][^>]*>/g, '')
    .replace(/\[\^[^\]]+\]:?/g, '')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[`*]|^#+ /gm, '')
    .trim();
}

export function getDescription(post: Post): string {
  return post.data.description ?? toPlainText(post.body ?? '').split(/\n\s*\n/)[0].replace(/\s+/g, ' ');
}

export function getReadingTime(post: Post): string {
  const words = toPlainText(post.body ?? '').split(/\s+/).length;
  const minutes = Math.ceil(words / 213);
  return minutes <= 1 ? 'One-minute read' : `${minutes}-minute read`;
}
