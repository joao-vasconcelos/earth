/* * */

import { availableFormats, defaultLocaleCode } from '@/i18n/config';
import translationMessages from '@/i18n/translations/pt.json';
import { getRequestConfig } from 'next-intl/server';

/* * */

export default getRequestConfig(async () => {
	//

	//
	// Get user best locale option

	const locale = defaultLocaleCode;

	//
	// Return the request configuration

	return {
		formats: availableFormats,
		locale: locale,
		messages: translationMessages,
	};

	//
});
