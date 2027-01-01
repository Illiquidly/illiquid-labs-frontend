export type DateInput = string | number | Date | null | undefined

const RELATIVE_TIME = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

const toValidDate = (value?: DateInput): Date | null => {
	if (value instanceof Date) {
		return Number.isNaN(value.getTime()) ? null : value
	}

	if (value == null || value === '') {
		return null
	}

	const date = new Date(value)
	return Number.isNaN(date.getTime()) ? null : date
}

const pad = (value: number) => String(value).padStart(2, '0')

const ordinal = (day: number) => {
	const remainder = day % 100
	if (remainder >= 11 && remainder <= 13) {
		return `${day}th`
	}

	return `${day}${['th', 'st', 'nd', 'rd'][day % 10] ?? 'th'}`
}

/** Parses a date-like value, returning `null` when it is missing or invalid. */
export const parseDate = (value?: DateInput): Date | null => toValidDate(value)

/** Formats a date with the patterns previously provided by Moment. */
export const formatDate = (
	value: DateInput,
	pattern: 'YYYY-MM-DD' | 'HH:mm' | 'L LT' | 'MMMM Do YYYY',
): string => {
	const date = toValidDate(value)
	if (!date) {
		return 'Invalid date'
	}

	if (pattern === 'YYYY-MM-DD') {
		return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
	}

	if (pattern === 'HH:mm') {
		return `${pad(date.getHours())}:${pad(date.getMinutes())}`
	}

	if (pattern === 'L LT') {
		return date.toLocaleString('en-US', {
			year: 'numeric',
			month: '2-digit',
			day: '2-digit',
			hour: 'numeric',
			minute: '2-digit',
		})
	}

	return `${date.toLocaleString('en-US', { month: 'long' })} ${ordinal(date.getDate())} ${date.getFullYear()}`
}

/** Relative time string matching Moment's `fromNow()` wording. */
export const fromNow = (value: DateInput): string => {
	const date = toValidDate(value)
	if (!date) {
		return 'Invalid date'
	}

	const deltaSeconds = Math.round((date.getTime() - Date.now()) / 1000)
	const absSeconds = Math.abs(deltaSeconds)

	if (absSeconds < 45) {
		return RELATIVE_TIME.format(deltaSeconds < 0 ? -1 : 1, 'second').replace(
			/1 second/,
			'a few seconds',
		)
	}

	if (absSeconds < 90) {
		return RELATIVE_TIME.format(Math.sign(deltaSeconds) || 1, 'minute')
	}

	const absMinutes = Math.round(absSeconds / 60)
	if (absMinutes < 45) {
		return RELATIVE_TIME.format(Math.sign(deltaSeconds) * absMinutes, 'minute')
	}

	if (absMinutes < 90) {
		return RELATIVE_TIME.format(Math.sign(deltaSeconds) || 1, 'hour')
	}

	const absHours = Math.round(absMinutes / 60)
	if (absHours < 22) {
		return RELATIVE_TIME.format(Math.sign(deltaSeconds) * absHours, 'hour')
	}

	if (absHours < 36) {
		return RELATIVE_TIME.format(Math.sign(deltaSeconds) || 1, 'day')
	}

	const absDays = Math.round(absHours / 24)
	if (absDays < 26) {
		return RELATIVE_TIME.format(Math.sign(deltaSeconds) * absDays, 'day')
	}

	if (absDays < 45) {
		return RELATIVE_TIME.format(Math.sign(deltaSeconds) || 1, 'month')
	}

	const absMonths = Math.round(absDays / 30)
	if (absDays < 320) {
		return RELATIVE_TIME.format(Math.sign(deltaSeconds) * absMonths, 'month')
	}

	if (absDays < 548) {
		return RELATIVE_TIME.format(Math.sign(deltaSeconds) || 1, 'year')
	}

	return RELATIVE_TIME.format(
		Math.sign(deltaSeconds) * Math.round(absDays / 365),
		'year',
	)
}

/** Adds whole seconds to a date-like value. */
export const addSeconds = (value: DateInput, seconds: number): Date => {
	const date = toValidDate(value) ?? new Date(NaN)
	return new Date(date.getTime() + seconds * 1000)
}

/** Adds whole days to a date-like value. */
export const addDays = (value: DateInput, days: number): Date => {
	const date = toValidDate(value) ?? new Date()
	const next = new Date(date)
	next.setDate(next.getDate() + days)
	return next
}

/** Returns local midnight for the given date. */
export const startOfDay = (value: DateInput = new Date()): Date => {
	const date = toValidDate(value) ?? new Date()
	return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

/** True when `left` is later than `right`. */
export const isAfter = (left: DateInput, right: DateInput): boolean => {
	const leftDate = toValidDate(left)
	const rightDate = toValidDate(right)
	if (!leftDate || !rightDate) {
		return false
	}

	return leftDate.getTime() > rightDate.getTime()
}

/** Combines a calendar date with a clock time in local time. */
export const combineDateAndTime = (
	dateValue: DateInput,
	timeValue: DateInput,
): Date => {
	const date = toValidDate(dateValue)
	const time = toValidDate(timeValue)
	if (!date || !time) {
		return new Date(NaN)
	}

	return new Date(
		date.getFullYear(),
		date.getMonth(),
		date.getDate(),
		time.getHours(),
		time.getMinutes(),
	)
}

/** Difference in whole seconds between two date-like values. */
export const diffSeconds = (end: DateInput, start: DateInput): number => {
	const endDate = toValidDate(end)
	const startDate = toValidDate(start)
	if (!endDate || !startDate) {
		return 0
	}

	return (endDate.getTime() - startDate.getTime()) / 1000
}

/** Current calendar year. */
export const currentYear = (): number => new Date().getFullYear()
