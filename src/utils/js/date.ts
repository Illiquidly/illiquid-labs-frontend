export type DateInput = string | number | Date | null | undefined

/** Missing values become an invalid date, as `new Date(null)` would be 1970. */
export const toDate = (value: DateInput) => new Date(value ?? NaN)

export const isInvalidDate = (date: Date) => Number.isNaN(date.getTime())

/** False when either date is missing. */
export const isAfter = (left: DateInput, right: DateInput) =>
	toDate(left) > toDate(right)

export const addSeconds = (value: DateInput, seconds: number) =>
	new Date(toDate(value).getTime() + seconds * 1000)

export const addDays = (date: Date, days: number) => {
	const nextDate = new Date(date)
	nextDate.setDate(nextDate.getDate() + days)

	return nextDate
}

/** Local midnight of a date. */
export const startOfDay = (date: Date) =>
	new Date(date.getFullYear(), date.getMonth(), date.getDate())

/** Day of the first and clock time of the second, in local time. */
export const combineDateAndTime = (
	dateInput: DateInput,
	timeInput: DateInput,
) => {
	const date = toDate(dateInput)
	const time = toDate(timeInput)

	return new Date(
		date.getFullYear(),
		date.getMonth(),
		date.getDate(),
		time.getHours(),
		time.getMinutes(),
	)
}

/** Seconds from `start` to `end`, or 0 when either is missing. */
export const diffSeconds = (end: DateInput, start: DateInput) => {
	const milliseconds = toDate(end).getTime() - toDate(start).getTime()

	return Number.isNaN(milliseconds) ? 0 : milliseconds / 1000
}

export const currentYear = () => new Date().getFullYear()
