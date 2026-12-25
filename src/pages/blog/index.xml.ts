import type { APIRoute } from 'astro';
import { createFeed } from '../../lib/feed';
import { getPosts } from '../../lib/posts';

export const GET: APIRoute = async ({ site }) => createFeed(await getPosts(), site);
