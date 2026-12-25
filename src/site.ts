import type { IconName } from './components/Icon.astro';

export const site = {
  title: 'Alex Gartner',
  tagline: 'Software Engineer',
  description: "Alex Gartner's Personal Website",
  since: 2024,
};

/**
 * Where the WebAssembly screen savers are hosted: the agartner-assets R2 bucket,
 * built from `web/` in the xscreensaver repo. Files under a version never change, so
 * bump it when uploading a new build.
 * For local builds, set PUBLIC_XSCREENSAVER_URL.
 */
export const xscreensaverUrl: string =
  import.meta.env.PUBLIC_XSCREENSAVER_URL ?? 'https://assets.agartner.com/xscreensaver/v1';

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Blog', href: '/blog/' },
];

export const social: { label: string; icon: IconName; href: string }[] = [
  { label: 'Github', icon: 'github', href: 'https://github.com/gartnera/' },
  { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/alexander_gartner' },
  { label: 'Linkedin', icon: 'linkedin', href: 'https://www.linkedin.com/in/agartner/' },
  { label: 'Gitlab', icon: 'gitlab', href: 'https://gitlab.com/gartnera/' },
  { label: 'Twitter', icon: 'twitter', href: 'https://twitter.com/hazroot/' },
  {
    // The address is encoded to keep it away from scrapers.
    label: 'Email',
    icon: 'email',
    href: "javascript:window.open(atob('bWFpbHRvOndlYnNpdGUtY29udGFjdC0yNUBhZ2FydG5lci5jb20='), '_blank')",
  },
];
