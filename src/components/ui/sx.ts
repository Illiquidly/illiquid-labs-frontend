import React from 'react'

/** Theme UI `sx` object still accepted by a few shared components. */
export type SxStyleObject = {
	[key: string]:
		| string
		| number
		| boolean
		| null
		| undefined
		| SxStyleObject
		| Array<string | number | boolean | null | undefined>
}

const SPACE = [0, 4, 8, 16, 32, 64, 128, 256]
const BREAKPOINTS = ['680px', '1024px', '1280px', '1600px']

const COLORS: Record<string, string> = {
	dark100: '#011D2C',
	dark200: '#013049',
	dark300: '#013049',
	dark400: '#012539',
	dark500: '#395E71',
	dark600: '#0E405A',
	gray100: '#000000',
	gray200: '#232530',
	gray300: '#58667E',
	gray400: '#4B5563',
	gray500: '#6B7280',
	gray600: '#9CA3AF',
	gray700: '#CFD6E4',
	gray800: '#EFF2F5',
	gray900: '#F9FAFB',
	gray1000: '#FFFFFF',
	natural50: '#F9FAFB',
	natural200: '#E5E7EB',
	natural300: '#D1D5DB',
	natural500: '#6B7280',
	neutral900: '#111827',
	primary90: 'linear-gradient(80.27deg, #1453CD -20.95%, #62CEFD 112.08%)',
	primary100: '#2463EB',
	primary200: '#4A87FF',
	primary300: '#5995C6',
	primary400: '#F0F6FF',
	primary500: '#F8FAFD',
	primary600: 'rgba(45, 115, 255, 0.1)',
	secondary100: '#B3C1C8',
	secondary200: '#8098A4',
	secondary300: '#5A7889',
	secondary400: '#395E71',
	secondary500: '#013049',
	secondary600: '#012539',
	secondary700: '#011D2C',
	success100: '#22C55E',
	success200: '#16A34A',
	success300: '#16A34A',
	success400: 'rgba(34, 197, 94, 0.2)',
	success600: '#16A34A',
	error100: '#EA3943',
	error200: '#FF3B30',
	error300: '#DC2626',
	error400: 'rgba(255, 59, 48, 0.2)',
	warning100: '#FF6628',
	warning200: '#F59E0B',
	warning300: '#D97706',
	warning400: '#FDE68A',
}

const ALIASES: Record<string, string[]> = {
	m: ['margin'],
	mt: ['marginTop'],
	mr: ['marginRight'],
	mb: ['marginBottom'],
	ml: ['marginLeft'],
	mx: ['marginLeft', 'marginRight'],
	my: ['marginTop', 'marginBottom'],
	p: ['padding'],
	pt: ['paddingTop'],
	pr: ['paddingRight'],
	pb: ['paddingBottom'],
	pl: ['paddingLeft'],
	px: ['paddingLeft', 'paddingRight'],
	py: ['paddingTop', 'paddingBottom'],
	bg: ['backgroundColor'],
	backgroundColor: ['backgroundColor'],
	color: ['color'],
	borderColor: ['borderColor'],
}

const SPACE_KEYS = new Set([
	'm',
	'mt',
	'mr',
	'mb',
	'ml',
	'mx',
	'my',
	'margin',
	'marginTop',
	'marginRight',
	'marginBottom',
	'marginLeft',
	'p',
	'pt',
	'pr',
	'pb',
	'pl',
	'px',
	'py',
	'padding',
	'paddingTop',
	'paddingRight',
	'paddingBottom',
	'paddingLeft',
	'gap',
	'rowGap',
	'columnGap',
	'top',
	'right',
	'bottom',
	'left',
	'inset',
	'width',
	'height',
	'minWidth',
	'maxWidth',
	'minHeight',
	'maxHeight',
	'borderRadius',
	'borderWidth',
	'borderTopLeftRadius',
	'borderTopRightRadius',
	'borderBottomLeftRadius',
	'borderBottomRightRadius',
])

const COLOR_KEYS = new Set([
	'bg',
	'backgroundColor',
	'background',
	'color',
	'borderColor',
	'fill',
	'stroke',
])

const UNITLESS_KEYS = new Set([
	'flex',
	'flexGrow',
	'flexShrink',
	'order',
	'zIndex',
	'opacity',
	'fontWeight',
	'lineHeight',
	'zoom',
])

const PSEUDO_ALIASES: Record<string, string> = {
	hover: '&:hover',
	focus: '&:focus',
	active: '&:active',
	disabled: '&:disabled',
}

/**
 * Resolves a Theme UI color token to a CSS color, or returns the raw value.
 */
export function resolveThemeColor(value?: string) {
	if (!value) {
		return undefined
	}

	return COLORS[value] ?? value
}

function camelToKebab(value: string) {
	return value.replace(/[A-Z]/g, match => `-${match.toLowerCase()}`)
}

function isPlainObject(value: unknown): value is SxStyleObject {
	return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function resolveSpace(value: number) {
	if (SPACE[value] != null) {
		return `${SPACE[value]}px`
	}

	return `${value}px`
}

function resolveCssValue(key: string, value: string | number | boolean) {
	if (typeof value === 'boolean') {
		return String(value)
	}

	if (COLOR_KEYS.has(key) && typeof value === 'string') {
		return COLORS[value] ?? value
	}

	if (typeof value === 'number') {
		if (SPACE_KEYS.has(key)) {
			return resolveSpace(value)
		}

		if (UNITLESS_KEYS.has(key)) {
			return String(value)
		}

		return `${value}px`
	}

	return value
}

function declarationsForValue(
	key: string,
	value: string | number | boolean
): string[] {
	const cssValue = resolveCssValue(key, value)
	const properties = ALIASES[key] ?? [key]

	return properties.map(
		property => `${camelToKebab(property)}:${cssValue}`
	)
}

function pickResponsiveValue(
	value: Array<string | number | boolean | null | undefined>,
	index: number
) {
	if (index < value.length) {
		return value[index]
	}

	return value[value.length - 1]
}

function cssForSx(
	sx: SxStyleObject,
	selector: string,
	breakpointIndex: number
): string {
	const declarations: string[] = []
	const nested: string[] = []

	Object.entries(sx).forEach(([rawKey, rawValue]) => {
		if (rawValue == null) {
			return
		}

		const key = PSEUDO_ALIASES[rawKey] ?? rawKey

		if (isPlainObject(rawValue)) {
			const nestedSelector = key.startsWith('&')
				? `${selector}${key.slice(1)}`
				: `${selector} ${key}`
			nested.push(cssForSx(rawValue, nestedSelector, breakpointIndex))
			return
		}

		let value: string | number | boolean | null | undefined = rawValue as
			| string
			| number
			| boolean

		if (Array.isArray(rawValue)) {
			value = pickResponsiveValue(rawValue, breakpointIndex)
		}

		if (value == null) {
			return
		}

		declarations.push(...declarationsForValue(key, value))
	})

	const block =
		declarations.length > 0
			? `${selector}{${declarations.join(';')}}`
			: ''

	return [block, ...nested].filter(Boolean).join('')
}

/**
 * Converts a Theme UI `sx` object into CSS, including responsive arrays.
 */
export function sxToCss(sx: SxStyleObject | undefined, selector: string) {
	if (!sx || Object.keys(sx).length === 0) {
		return ''
	}

	const hasResponsiveValue = Object.values(sx).some(value => Array.isArray(value))
	const baseCss = cssForSx(sx, selector, 0)

	if (!hasResponsiveValue) {
		return baseCss
	}

	const mediaCss = BREAKPOINTS.map((breakpoint, index) => {
		const css = cssForSx(sx, selector, index + 1)
		if (!css) {
			return ''
		}

		return `@media screen and (min-width:${breakpoint}){${css}}`
	}).join('')

	return `${baseCss}${mediaCss}`
}

/**
 * Applies a Theme UI `sx` object as a generated class plus optional style tag.
 */
export function useSx(sx?: SxStyleObject) {
	const reactId = React.useId()
	const hasSx = Boolean(sx && Object.keys(sx).length > 0)
	const className = hasSx ? `sx${reactId.replace(/:/g, '')}` : undefined
	const css = className ? sxToCss(sx, `.${className}`) : ''
	const styleTag = css
		? React.createElement('style', {
				dangerouslySetInnerHTML: { __html: css },
		  })
		: null

	return { className, styleTag }
}
