/* * */

import { MainWrapper } from '@/components/shared/MainWrapper';
import { ThemeContextProvider } from '@/contexts/Theme.context';
import { availableFormats } from '@/i18n/config';
import { NextIntlClientProvider } from 'next-intl';
import { Work_Sans } from 'next/font/google';

/* * */

const workSans = Work_Sans({
	display: 'swap',
	subsets: ['latin'],
	variable: '--font-work-sans',
	weight: ['400', '500', '600', '700'],
});

export const metadata = {
	description: 'Hey! I`m João de Vasconcelos. Come take a look at my work :)',
	metadataBase: new URL(process.env.SITE_URL || 'https://joao.earth'),
	title: 'Earth › João',
};

/* * */

export default function RootLayout({ children }) {
	return (
		<ThemeContextProvider>
			<html className={workSans.variable} data-theme="planet" lang="en">
				<body>
					<NextIntlClientProvider formats={availableFormats}>
						<MainWrapper>
							{children}
						</MainWrapper>
					</NextIntlClientProvider>
				</body>
			</html>
		</ThemeContextProvider>
	);
}
