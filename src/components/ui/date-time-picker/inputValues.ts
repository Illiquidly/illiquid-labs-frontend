const pad = (value: number) => String(value).padStart(2, '0')

/** Local day as date inputs write it, e.g. "2027-01-31". */
export const toDayValue = (date: Date) =>
	`${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

/** Local clock time as time inputs write it, e.g. "18:30". */
export const toTimeValue = (date: Date) =>
	`${pad(date.getHours())}:${pad(date.getMinutes())}`

// A date-time string without an offset is parsed in the local timezone.

/** Local midnight of the picked day. */
export const parseDayValue = (day: string) => new Date(`${day}T00:00`)

/** Today at the picked time. */
export const parseTimeValue = (time: string) =>
	new Date(`${toDayValue(new Date())}T${time}`)
