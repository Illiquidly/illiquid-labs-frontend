import { NFT } from 'modules/nfts/types'

export const SORT = {
	Ascending: 'ASC',
	Descending: 'DESC',
} as const

export type SORT = (typeof SORT)[keyof typeof SORT]

export const SORT_OPTIONS = [
	{ value: SORT.Ascending, label: 'A to Z' },
	{ value: SORT.Descending, label: 'Z to A' },
]

const getSortName = ({ name = '' }: NFT) => name.toLowerCase()

export const sortByName = (nfts: NFT[], sort: SORT) => {
	const direction = sort === SORT.Ascending ? 1 : -1

	return nfts.toSorted(
		(left, right) =>
			direction * getSortName(left).localeCompare(getSortName(right)),
	)
}
