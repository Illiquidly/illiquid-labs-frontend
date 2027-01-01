import { ListedAsset } from 'modules/blockchain/assetTypes'
import { NFT } from 'modules/nfts/types'
import { APIGetAllResponse, APIPagination, SortOrder } from 'types/common'
import {
	buildListQuery,
	whereContains,
	whereEquals,
	whereIn,
	whereNotIn,
} from 'utils/api/crudFilters'
import { apiClient } from 'utils/http/clients'
import { keysToCamel } from 'utils/js/keysToCamel'
import { LoanOffer, LoanTerms, OFFER_STATE } from './loanOffersService'

export const LOAN_STATE = {
	Published: 'published',
	Started: 'started',
	Defaulted: 'defaulted',
	PendingDefault: 'pending_default',
	Ended: 'ended',
	Inactive: 'inactive',
} as const

export type LOAN_STATE = (typeof LOAN_STATE)[keyof typeof LOAN_STATE]

interface LoanFavorites {
	id: number
	network: string
	user: string
	loans: string[]
}

interface LoanInfo {
	associatedAssets: ListedAsset[]
	listDate: string
	state: LOAN_STATE
	offerAmount: number
	activeOffer?: LoanOffer
	startBlock?: number
	comment: string
	loanPreview: {
		cw721Coin: NFT
	}
	terms: LoanTerms
}

export interface Loan {
	id: number
	network: string
	borrower: string
	loanId: number
	loanFavorites: LoanFavorites[]
	offers: LoanOffer[]
	loanInfo: LoanInfo
}

interface LoanFilters {
	loanIds?: string[]
	states?: string[]
	collections?: string[]
	borrowers?: string[]
	search?: string
	excludeMyLoans?: boolean
	excludeLoans?: (string | number)[]
	myAddress: string
	favoritesOf?: string
	offeredBy?: string[]
	fundedByMe?: boolean
	hasOffers?: boolean
	lenders?: string[]
}

/** The API has no "has offers" flag, so this matches an offer in any state. */
const ANY_OFFER_STATE = Object.values(OFFER_STATE)

const getAllLoans = async (
	network: string,
	filters?: LoanFilters,
	pagination?: APIPagination,
	sort?: SortOrder,
) => {
	const query = buildListQuery({
		conditions: [
			{ network },
			...whereIn('loanId', filters?.loanIds),
			...whereIn('state', filters?.states),
			...whereIn(
				'cw721Assets_collection_join.collectionAddress',
				filters?.collections,
			),
			...whereIn('offers.state', filters?.hasOffers ? ANY_OFFER_STATE : undefined),
			...whereIn('offers.lender', filters?.offeredBy),
			...whereIn('offers.lender', filters?.lenders),
			...whereIn(
				'offers.lender',
				filters?.fundedByMe ? [filters.myAddress] : undefined,
			),
			...whereIn(
				'offers.state',
				filters?.fundedByMe ? [OFFER_STATE.Accepted] : undefined,
			),
			...whereIn('borrower', filters?.borrowers),
			...whereContains('cw721Assets.allNftInfo', filters?.search),
			...whereNotIn(
				'borrower',
				filters?.excludeMyLoans ? [filters.myAddress] : undefined,
			),
			...whereNotIn('id', filters?.excludeLoans),
			...whereEquals('loanFavorites.user', filters?.favoritesOf),
		],
		pagination,
		sort,
	})

	return apiClient.get<APIGetAllResponse<Loan>>(`loans?${query}`)
}

/** Asks the backend to re-index the loan from chain and returns the fresh copy. */
const getLoan = async (network: string, loanId: string, borrower: string) => {
	const loan = await apiClient.patch(
		`loans?network=${network}&loanId=${loanId}&borrower=${borrower}`,
	)

	return keysToCamel<Loan>(loan)
}

export const LoansService = { getAllLoans, getLoan }
