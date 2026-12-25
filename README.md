# agartner.com

Built with [Astro](https://astro.build) and MDX. Deployed on Cloudflare Pages.

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # type-checks, then writes dist/
```

## Writing a post

Add `src/content/blog/<slug>/index.mdx`. Images and components used only by that post go in the same folder.

```mdx
---
title: My post
date: 2026-12-25
tags: [linux]
draft: true # optional: visible in `pnpm dev` only, like posts with a future date
---
import Demo from './Demo.tsx';

<Demo client:visible />

<Notice type="tip">Available in every post without an import.</Notice>
```

`client:visible` loads a component's JavaScript when it scrolls into view. Without a `client:` directive it renders as static HTML.
## Changing the design

| What | Where |
| --- | --- |
| Colours, fonts, type sizes, page width | `src/styles/tokens.css` |
| Base element styles (links, headings, code) | `src/styles/global.css` |
| Header, footer, post list, icons | `src/components/` |
| How Markdown elements render in posts | `src/components/mdx/` |
| Page shells | `src/layouts/` |
| Name, nav and social links | `src/site.ts` |
