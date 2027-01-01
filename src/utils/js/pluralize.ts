/** "1 day", "2 days". */
export const pluralize = (count: number, singular: string) =>
	`${count} ${singular}${count === 1 ? '' : 's'}`
