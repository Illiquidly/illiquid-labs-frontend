type QueryPrimitive = string | number | boolean | null | undefined

export type CrudSearch =
	| QueryPrimitive
	| CrudSearch[]
	| { [key: string]: CrudSearch }

type FilterOperator = '$eq' | '$ne' | '$in' | '$cont'

interface FilterInput {
	field: string
	operator: FilterOperator
	value: QueryPrimitive | QueryPrimitive[]
}

interface JoinInput {
	field: string
}

interface SortInput {
	field: string
	order: 'ASC' | 'DESC'
}

const encode = (value: string) => encodeURIComponent(value)

/**
 * Builds NestJS CRUD query strings without `@nestjsx/crud-request`.
 * Output matches the previous `CrudQueryBuilder` encoding.
 */
export class CrudQueryBuilder {
	private joins: string[] = []
	private filters: FilterInput[] = []
	private searchValue: CrudSearch | null = null
	private limitValue: number | null = null
	private pageValue: number | null = null
	private sorts: SortInput[] = []

	static create() {
		return new CrudQueryBuilder()
	}

	setJoin(join: JoinInput) {
		this.joins.push(join.field)
		return this
	}

	setFilter(filter: FilterInput) {
		this.filters.push(filter)
		return this
	}

	search(search: CrudSearch) {
		this.searchValue = search
		return this
	}

	setLimit(limit?: number) {
		if (limit != null) {
			this.limitValue = limit
		}
		return this
	}

	setPage(page?: number) {
		if (page != null) {
			this.pageValue = page
		}
		return this
	}

	sortBy(sort: SortInput) {
		this.sorts.push(sort)
		return this
	}

	query() {
		const parts: string[] = []

		this.joins.forEach((field, index) => {
			parts.push(`${encode(`join[${index}]`)}=${encode(field)}`)
		})

		this.filters.forEach((filter, index) => {
			const value = Array.isArray(filter.value)
				? filter.value.join(',')
				: String(filter.value ?? '')
			parts.push(
				`${encode(`filter[${index}]`)}=${encode(`${filter.field}||${filter.operator}||${value}`)}`
			)
		})

		if (this.searchValue != null) {
			parts.push(`s=${encode(JSON.stringify(this.searchValue))}`)
		}

		if (this.limitValue != null) {
			parts.push(`limit=${this.limitValue}`)
		}

		if (this.pageValue != null) {
			parts.push(`page=${this.pageValue}`)
		}

		this.sorts.forEach((sort, index) => {
			parts.push(
				`${encode(`sort[${index}]`)}=${encode(`${sort.field},${sort.order}`)}`
			)
		})

		return parts.join('&')
	}
}
