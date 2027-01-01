import { DateInput, isInvalidDate, toDate } from './date'

const ORDINAL_RULES = new Intl.PluralRules('en', { type: 'ordinal' })

const ORDINAL_SUFFIXES: Partial<Record<Intl.LDMLPluralRule, string>> = {
	one: 'st',
	two: 'nd',
	few: 'rd',
}

const toOrdinal = (day: number) =>
	`${day}${ORDINAL_SUFFIXES[ORDINAL_RULES.select(day)] ?? 'th'}`

const FORMATTERS = {
	/** 07/04/2024, 2:05 PM */
	'L LT': (date: Date) =>
		date.toLocaleString('en-US', {
			year: 'numeric',
			month: '2-digit',
			day: '2-digit',
			hour: 'numeric',
			minute: '2-digit',
		}),
	/** July 4th 2024 */
	'MMMM Do YYYY': (date: Date) =>
		`${date.toLocaleString('en-US', { month: 'long' })} ${toOrdinal(date.getDate())} ${date.getFullYear()}`,
}

/** Formats a date in the viewer's time zone. */
export const formatDate = (
	value: DateInput,
	pattern: keyof typeof FORMATTERS,
) => {
	const date = toDate(value)

	return isInvalidDate(date) ? 'Invalid date' : FORMATTERS[pattern](date)
}
