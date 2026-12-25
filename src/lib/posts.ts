import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../site';

export type Post = CollectionEntry<'blog'>;

/** Published posts, newest first. Drafts and future-dated posts only show up in development. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) =>
    import.meta.env.DEV || (!data.draft && data.date.getTime() <= Date.now()),
  );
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

/** Keeps slugs safe in URLs, with C, C# and C++ staying distinct. */
export const tagSlug = (tag: string) =>
  tag
    .toLowerCase()
    .replaceAll('#', '-sharp')
    .replaceAll('+', '-plus')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '');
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

/** Splits a post's MDX source into blocks of plain prose, leaving out code that isn't content. */
function toPlainBlocks(source: string): string[] {
  return source
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter((block) => !/^(import\b|export\b|<|\{|!\[)/.test(block))
    .map((block) =>
      block
        .replace(/^```.*$/gm, '')
        .replace(/\[\^[^\]]+\]:?/g, '')
        .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/[`*]/g, '')
        .trim(),
    )
    .filter(Boolean);
}

export function getDescription(post: Post): string {
  if (post.data.description) return post.data.description;
  const paragraph = toPlainBlocks(post.body ?? '').find((block) => !block.startsWith('#'));
  return paragraph?.replace(/\s+/g, ' ') ?? site.description;
}

export function getReadingTime(post: Post): string {
  const words = toPlainBlocks(post.body ?? '').join(' ').split(/\s+/).length;
  const minutes = Math.ceil(words / 213);
  return minutes <= 1 ? 'One-minute read' : `${minutes}-minute read`;
}
