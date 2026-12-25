import type { APIRoute } from 'astro';
import { getPosts, getTags, postUrl, tagUrl } from '../lib/posts';

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  const tags = await getTags();
  const paths = ['/', '/blog/', ...posts.map(postUrl), '/tags/', ...tags.map((tag) => tagUrl(tag.slug))];
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site)}</loc></url>`).join('\n');

  return new Response(
    `<?xml version="1.0" encoding="utf-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
