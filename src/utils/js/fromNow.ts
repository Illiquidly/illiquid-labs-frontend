import { DateInput, isInvalidDate, toDate } from './date'

const RELATIVE_TIME = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

const A_FEW_SECONDS = 45

/** Largest fitting unit. Each one starts a bit early: 45 minutes already reads as an hour. */
const getDistance = (
	seconds: number,
): [amount: number, unit: Intl.RelativeTimeFormatUnit] => {
	const minutes = Math.round(seconds / 60)
	const hours = Math.round(minutes / 60)
	const days = Math.round(hours / 24)

	if (seconds < 90) {
		return [1, 'minute']
	}

	if (minutes < 45) {
		return [minutes, 'minute']
	}

	if (minutes < 90) {
		return [1, 'hour']
	}

	if (hours < 22) {
		return [hours, 'hour']
	}

	if (hours < 36) {
		return [1, 'day']
	}

	if (days < 26) {
		return [days, 'day']
	}

	if (days < 45) {
		return [1, 'month']
	}

	if (days < 320) {
		return [Math.round(days / 30), 'month']
	}

	if (days < 548) {
		return [1, 'year']
	}

	return [Math.round(days / 365), 'year']
}

/** "3 days ago", "in 2 hours", "yesterday". */
export const fromNow = (value: DateInput) => {
	const date = toDate(value)

	if (isInvalidDate(date)) {
		return 'Invalid date'
	}

	const seconds = Math.round((date.getTime() - Date.now()) / 1000)
	const isPast = seconds < 0
	const distance = Math.abs(seconds)

	if (distance < A_FEW_SECONDS) {
		return isPast ? 'a few seconds ago' : 'in a few seconds'
	}

	const [amount, unit] = getDistance(distance)

	return RELATIVE_TIME.format(isPast ? -amount : amount, unit)
}
