/* * */

import { type NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

/* * */

const nextConfig: NextConfig = {
	agentRules: false,
	images: { unoptimized: true },
	experimental: { agentUpgrade: false },
	output: 'export',
	reactStrictMode: true,
	trailingSlash: true,
};

export default createNextIntlPlugin()(nextConfig);
