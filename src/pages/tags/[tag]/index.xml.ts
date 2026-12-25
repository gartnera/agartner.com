import type { APIRoute, GetStaticPaths } from 'astro';
import { createFeed } from '../../../lib/feed';
import { getTags, type Tag } from '../../../lib/posts';
import { site as siteInfo } from '../../../site';

export const getStaticPaths = (async () =>
  (await getTags()).map((tag) => ({ params: { tag: tag.slug }, props: { tag } }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ tag: Tag }> = ({ props, site }) =>
  createFeed(props.tag.posts, site, `${props.tag.label} · ${siteInfo.title}`);
