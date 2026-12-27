/* * */

import { sitePath } from '@/utils/site-path';

/* * */

export const dynamic = 'force-static';

export default function manifest() {
	return {
		description: 'João de Vasconcelos',
		display: 'standalone',
		icons: [
			{
				sizes: '192x192',
				src: sitePath('/android-chrome-192x192.png'),
				type: 'image/png',
			},
			{
				sizes: '512x512',
				src: sitePath('/android-chrome-512x512.png'),
				type: 'image/png',
			},
		],
		name: 'Earth',
		short_name: 'João\'s Earth',
		start_url: sitePath('/'),
	};
}
