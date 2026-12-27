/* * */

import { type NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

/* * */

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig: NextConfig = {
	basePath,
	env: { NEXT_PUBLIC_BASE_PATH: basePath },
	agentRules: false,
	images: { unoptimized: true },
	output: 'export',
	reactStrictMode: true,
	trailingSlash: true,
};

export default createNextIntlPlugin()(nextConfig);
