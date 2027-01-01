import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	trailingSlash: true,
	agentRules: false,
	redirects: async () => [
		{ source: '/', destination: '/dashboard', permanent: false },
	],
	turbopack: {
		resolveAlias: {
			// The Terra SDK imports `fs`, which browsers don't have. It never calls it there.
			fs: './src/lib/empty.ts',
		},
		rules: {
			'*.css': {
				loaders: ['@tailwindcss/turbopack'],
			},
		},
	},
}

export default nextConfig
