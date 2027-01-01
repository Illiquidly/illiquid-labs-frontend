import { BLOCKS_PER_DAY } from 'constants/core'
import { calculateRangePercentage } from 'utils/js/calculateRangePercentage'
import { Loan } from './api/loansService'

/** Terms in force: those of the accepted offer, or the ones the borrower asked for. */
export const getLoanTerms = ({ loanInfo }: Loan) => {
	const acceptedTerms = loanInfo.activeOffer?.offerInfo?.terms
	const askedTerms = loanInfo.terms

	return {
		amount: acceptedTerms?.principle?.amount ?? askedTerms?.principle?.amount,
		currency:
			acceptedTerms?.principle?.currency ?? askedTerms?.principle?.currency,
		interestRate: acceptedTerms?.interestRate ?? askedTerms?.interestRate ?? 0,
		totalAmountToRepay:
			acceptedTerms?.totalAmountToRepay ?? askedTerms?.totalAmountToRepay ?? 0,
		durationInDays: Math.floor(
			(acceptedTerms?.durationInBlocks ?? askedTerms?.durationInBlocks ?? 0) /
				BLOCKS_PER_DAY,
		),
	}
}

/** How close a funded loan is to defaulting. `undefined` until it is funded. */
export const getLoanDefaultProgress = (
	{ loanInfo }: Loan,
	latestBlockHeight?: number,
) => {
	const { startBlock, activeOffer } = loanInfo

	if (!startBlock || latestBlockHeight == null) {
		return undefined
	}

	const defaultBlock =
		startBlock + (activeOffer?.offerInfo?.terms?.durationInBlocks ?? 0)
	const blocksUntilDefault = defaultBlock - latestBlockHeight

	return {
		blocksUntilDefault,
		daysUntilDefault: (blocksUntilDefault / BLOCKS_PER_DAY).toFixed(2),
		percentage: calculateRangePercentage(
			latestBlockHeight,
			startBlock,
			defaultBlock,
		),
	}
}
