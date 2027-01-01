export interface APIGetAllResponse<T> {
	data: T[]
	count: number
	total: number
	page: number
	pageCount: number
}

export interface APIPagination {
	page?: number
	limit?: number
}

export type SortOrder = 'ASC' | 'DESC'

export type ChainId = 'phoenix-1' | 'pisco-1'

export type NetworkName = 'mainnet' | 'testnet'
