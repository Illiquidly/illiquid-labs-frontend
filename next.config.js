/** @type {import('next').NextConfig} */
const nextConfig = {
	output: 'export',
	trailingSlash: true,
	pageExtensions: ['page.tsx', 'page.ts', 'page.jsx', 'page.js'],
	images: {
		unoptimized: true,
	},
	agentRules: false,
	turbopack: {
		resolveAlias: {
			fs: './src/lib/empty.ts',
		},
		rules: {
			'*.css': {
				loaders: ['@tailwindcss/turbopack'],
			},
		},
	},
}

module.exports = nextConfig
