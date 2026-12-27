/* * */

import { sitePath } from '@/utils/site-path';
import { type Element } from 'hast';
import { type Plugin } from 'unified';
import { visit } from 'unist-util-visit';

/* * */

export function staticContentUrl(url: string) {
	if (url.startsWith('/') && !url.startsWith('//')) return sitePath(url);
	return url;
}

export const rehypeStaticLinks: Plugin = () => {
	return (tree) => {
		visit(tree, 'element', (node: Element) => {
			for (const attribute of ['href', 'src']) {
				const url = node.properties[attribute];
				if (typeof url === 'string') node.properties[attribute] = staticContentUrl(url);
			}
		});
	};
};
