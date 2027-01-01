import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier/flat'

export default defineConfig([
	...nextVitals,
	...nextTs,
	prettier,
	{
		rules: {
			'react/prop-types': 'off',
			'react/display-name': 'off',
			'@typescript-eslint/no-unused-vars': [
				'error',
				{ argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
			],
			'@typescript-eslint/no-explicit-any': 'warn',
			'@typescript-eslint/no-require-imports': 'off',
			'@typescript-eslint/no-empty-object-type': 'off',
			'react-hooks/exhaustive-deps': 'warn',
			'react-hooks/set-state-in-effect': 'off',
			'react/react-in-jsx-scope': 'off',
			'no-nested-ternary': 'off',
		},
	},
	globalIgnores([
		'.next/**',
		'out/**',
		'build/**',
		'next-env.d.ts',
		'node_modules/**',
		'vendor/**',
	]),
])
