import rss from '@astrojs/rss';
import { site } from '../site';
import { getDescription, postUrl, type Post } from './posts';

export function createFeed(posts: Post[], origin: URL | undefined, title = site.title) {
  return rss({
    title,
    description: site.description,
    site: origin!,
    customData: '<language>en</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      link: postUrl(post),
      pubDate: post.data.date,
      description: getDescription(post),
      categories: post.data.tags,
    })),
  });
}
