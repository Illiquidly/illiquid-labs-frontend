import { approveNFT, toCw721Coin } from 'modules/blockchain/nftMessages'
import {
	postManyTransactions,
	postTransaction,
} from 'modules/blockchain/postTransaction'
import { NFT } from 'modules/nfts/types'
import {
	executeLoanContract,
	getLoanContractAddress,
	toLoanTerms,
} from './messages'

export const createLoanListing = async (
	nfts: NFT[],
	durationInDays: number | string,
	interestRate: number | string,
	amountNative: number | string,
	previewNFT: NFT,
	comment?: string,
) =>
	postManyTransactions([
		...nfts.map(nft => approveNFT(nft, getLoanContractAddress())),
		executeLoanContract({
			deposit_collaterals: {
				tokens: nfts.map(toCw721Coin),
				terms: toLoanTerms(durationInDays, interestRate, amountNative),
				comment,
				loan_preview: toCw721Coin(previewNFT),
			},
		}),
	])

export const modifyLoanListing = async (
	loanId: string | number,
	durationInDays: number | string,
	interestRate: number | string,
	amountNative: number | string,
	comment?: string,
) =>
	postTransaction(
		executeLoanContract({
			modify_collaterals: {
				loan_id: loanId,
				terms: toLoanTerms(durationInDays, interestRate, amountNative),
				...(comment ? { comment } : {}),
			},
		}),
	)

export const cancelLoanListing = async (loanId: string | number) =>
	postTransaction(
		executeLoanContract({ withdraw_collaterals: { loan_id: loanId } }),
	)
