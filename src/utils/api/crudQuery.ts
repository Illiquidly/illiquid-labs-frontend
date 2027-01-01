import { SortOrder } from 'types/common'

export type CrudSearch =
	| string
	| number
	| boolean
	| null
	| undefined
	| CrudSearch[]
	| { [key: string]: CrudSearch }

interface CrudQuery {
	/** Relation to join, as the backend only filters on joined tables. */
	join?: string
	/** Values that fields have to be equal to. */
	filters?: Record<string, string>
	/** Conditions that plain filters can't express. */
	search?: CrudSearch
	limit?: number
	page?: number
	sort?: { field: string; order: SortOrder }
}

/** Serialises a query for the backend's NestJS CRUD endpoints. */
export const buildCrudQuery = ({
	join,
	filters = {},
	search,
	limit,
	page,
	sort,
}: CrudQuery) => {
	const parameters: [name: string, value?: string | number][] = [
		['join[0]', join],
		...Object.entries(filters).map(([field, value], index): [string, string] => [
			`filter[${index}]`,
			`${field}||$eq||${value}`,
		]),
		['s', search == null ? undefined : JSON.stringify(search)],
		['limit', limit],
		['page', page],
		['sort[0]', sort && `${sort.field},${sort.order}`],
	]

	return parameters
		.flatMap(([name, value]) =>
			value == null
				? []
				: [`${encodeURIComponent(name)}=${encodeURIComponent(value)}`],
		)
		.join('&')
}
