/* * */

import { rehypeExternalLinks } from '@/utils/setup-external-links';
import { rehypeStaticLinks } from '@/utils/setup-static-links';
import { youtubePlugin } from '@/utils/setup-youtube';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';

/* * */

export async function markdownToHtml(markdown: string) {
	const result = await unified()
		.use(remarkParse) // Parse markdown
		.use(remarkGfm) // Support GFM (tables, autolinks, tasklists, strikethrough)
		.use(youtubePlugin) // Handle custom YouTube tag
		.use(remarkRehype, { allowDangerousHtml: true }) // Transform Markdown into an HTML string
		.use(rehypeStaticLinks) // Prefix root-relative links for the static site
		.use(rehypeExternalLinks) // Add target="_blank" and rel="noopener noreferrer" to external links
		.use(rehypeStringify, { allowDangerousHtml: true }) // Serialize a string into HTML elements
		.process(markdown);
	return result.toString();
}
