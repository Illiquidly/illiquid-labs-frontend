import { readdirSync } from 'node:fs'

import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier/flat'

const PAGES = readdirSync('src/app', { withFileTypes: true })
	.filter(entry => entry.isDirectory())
	.map(({ name }) => name)

const NO_PARENT_IMPORTS = {
	group: ['../*'],
	message: 'Import from the src root instead.',
}
const NO_PAGE_IMPORTS = {
	group: ['app/*'],
	message: 'Only pages use code from a page. Move shared code to a module.',
}
const NO_MODULE_IMPORTS = {
	group: ['modules/*'],
	message: 'Code for the whole app must not depend on a module.',
}

const restrictImports = (files, patterns) => ({
	files,
	rules: { 'no-restricted-imports': ['error', { patterns }] },
})

export default defineConfig([
	...nextVitals,
	...nextTs,
	prettier,
	{
		rules: {
			curly: 'error',
			'no-nested-ternary': 'error',
			'react/jsx-no-useless-fragment': 'error',
			'@typescript-eslint/no-unused-vars': [
				'error',
				{ argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
			],
			'@typescript-eslint/no-explicit-any': 'error',
		},
	},
	// What a page, a module and shared code may import. See "Structure" in the README.
	restrictImports(
		['src/modules/**', 'src/components/layout/**'],
		[NO_PARENT_IMPORTS, NO_PAGE_IMPORTS],
	),
	restrictImports(
		[
			'src/components/{ui,form,dialogs}/**',
			'src/{constants,hooks,types,utils}/**',
		],
		[NO_PARENT_IMPORTS, NO_PAGE_IMPORTS, NO_MODULE_IMPORTS],
	),
	...PAGES.map(page =>
		restrictImports(
			[`src/app/${page}/**`],
			[
				NO_PARENT_IMPORTS,
				{
					group: ['app/*', `!app/${page}`],
					message: 'Pages don’t share code directly. Move it to a module.',
				},
			],
		),
	),
	globalIgnores([
		'.next/**',
		'next-env.d.ts',
		'node_modules/**',
		'vendor/**',
	]),
])
