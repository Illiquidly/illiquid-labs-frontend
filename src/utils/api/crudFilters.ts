import { APIPagination, SortOrder } from 'types/common'
import { buildCrudQuery, CrudSearch } from './crudQuery'

type Values = (string | number)[]

/** Each helper returns zero or one condition, so callers can spread it into `$and`. */
export const whereIn = (field: string, values?: Values): CrudSearch[] =>
	values?.length ? [{ [field]: { $in: values } }] : []

export const whereNotIn = (field: string, values?: Values): CrudSearch[] =>
	values?.length ? [{ [field]: { $notin: values } }] : []

export const whereEquals = (field: string, value?: string): CrudSearch[] =>
	value ? [{ [field]: { $eq: value } }] : []

export const whereContains = (field: string, value?: string): CrudSearch[] =>
	value ? [{ [field]: { $cont: value } }] : []

interface ListQuery {
	conditions: CrudSearch[]
	pagination?: APIPagination
	sortField?: string
	sort?: SortOrder
	join?: string
}

/** Query string for a list endpoint. Newest first, unless told otherwise. */
export const buildListQuery = ({
	conditions,
	pagination,
	sortField = 'id',
	sort = 'DESC',
	join,
}: ListQuery) =>
	buildCrudQuery({
		join,
		search: { $and: conditions },
		limit: pagination?.limit,
		page: pagination?.page,
		sort: { field: sortField, order: sort },
	})
