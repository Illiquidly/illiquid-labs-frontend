import { toBaseUnits } from 'modules/blockchain/amounts'
import { postTransaction } from 'modules/blockchain/postTransaction'
import { executeLoanContract, toLoanTerms } from './messages'

export const makeLoanOffer = async (
	loanId: string | number,
	borrower: string,
	durationInDays: number | string,
	interestRate: number | string,
	amountNative: number | string,
	comment?: string,
) =>
	postTransaction(
		executeLoanContract(
			{
				make_offer: {
					borrower,
					loan_id: Number(loanId),
					terms: toLoanTerms(durationInDays, interestRate, amountNative),
					comment,
				},
			},
			{ luna: toBaseUnits(amountNative) },
		),
	)

export const cancelOffer = async (globalOfferId: string) =>
	postTransaction(
		executeLoanContract({ cancel_offer: { global_offer_id: globalOfferId } }),
	)

export const withdrawRefusedOffer = async (globalOfferId: string) =>
	postTransaction(
		executeLoanContract({
			withdraw_refused_offer: { global_offer_id: globalOfferId },
		}),
	)

export const acceptOffer = async (globalOfferId: string) =>
	postTransaction(
		executeLoanContract({ accept_offer: { global_offer_id: globalOfferId } }),
	)

export const refuseOffer = async (globalOfferId: string) =>
	postTransaction(
		executeLoanContract({ refuse_offer: { global_offer_id: globalOfferId } }),
	)
