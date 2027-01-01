import { Coin, HumanCoin } from 'modules/blockchain/assetTypes'
import { APIGetAllResponse, APIPagination } from 'types/common'
import { buildListQuery, whereIn } from 'utils/api/crudFilters'
import { apiClient } from 'utils/http/clients'
import { keysToCamel } from 'utils/js/keysToCamel'
import { Loan } from './loansService'

export const OFFER_STATE = {
	Accepted: 'accepted',
	Cancelled: 'cancelled',
	Published: 'published',
	Refused: 'refused',
} as const

export type OFFER_STATE = (typeof OFFER_STATE)[keyof typeof OFFER_STATE]

export interface LoanTerms {
	principle: HumanCoin
	interest: string
	interestRate: string
	durationInBlocks: number
	totalAmountToRepay: string
}

export interface LoanOffer {
	id: number
	network: string
	globalOfferId: string
	borrower: string
	loan: Loan
	offerInfo: {
		lender: string
		terms: LoanTerms
		state: OFFER_STATE
		listDate: string
		depositedFunds?: Coin
		comment: string
	}
}

interface LoanOffersFilters {
	loanIds?: string[]
	borrowers?: string[]
}

const getAllLoanOffers = async (
	network: string,
	filters?: LoanOffersFilters,
	pagination?: APIPagination,
) => {
	const query = buildListQuery({
		conditions: [
			{ network },
			...whereIn('loan.loanId', filters?.loanIds),
			...whereIn('borrower', filters?.borrowers),
		],
		pagination,
	})

	return apiClient.get<APIGetAllResponse<LoanOffer>>(`loan-offers?${query}`)
}

/** Asks the backend to re-index the offer from chain and returns the fresh copy. */
const getLoanOffer = async (network: string, globalOfferId: string) => {
	const loanOffer = await apiClient.patch(
		`loan-offers?network=${network}&globalOfferId=${globalOfferId}`,
	)

	return keysToCamel<LoanOffer>(loanOffer)
}

export const LoanOffersService = { getAllLoanOffers, getLoanOffer }
