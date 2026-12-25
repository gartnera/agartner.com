import H2 from './H2.astro';
import H3 from './H3.astro';
import H4 from './H4.astro';
import Link from './Link.astro';
import Notice from './Notice.astro';
import Screensaver from './Screensaver.astro';

/**
 * Passed to every post. Lowercase keys replace the element Markdown generates;
 * the rest can be used in posts without importing them.
 */
export const mdxComponents = { a: Link, h2: H2, h3: H3, h4: H4, Notice, Screensaver };
