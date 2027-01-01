import { FilterOption } from 'types/options'

const toOption = (label: string): FilterOption => ({ label, value: label })

/** Options for a status filter, or only the given ones, e.g. as the initial selection. */
export const getStatusOptions = <Status extends string>(
	statesByStatus: Record<Status, unknown[]>,
	statuses = Object.keys(statesByStatus) as Status[],
) => statuses.map(toOption)

/** Backend states covered by the selected statuses. */
export const getSelectedStates = <State>(
	statesByStatus: Record<string, State[]>,
	statuses: FilterOption[],
) => statuses.flatMap(({ value }) => statesByStatus[value])

export const getSelectedValues = (options: FilterOption[]) =>
	options.map(({ value }) => value)
