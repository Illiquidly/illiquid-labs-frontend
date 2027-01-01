import { FavoriteListingType } from 'modules/favorites/favoritesService'
import { getNFTs } from 'modules/listings/assets'
import { Loan } from 'modules/loans/api/loansService'
import { NFT } from 'modules/nfts/types'
import { Raffle } from 'modules/raffles/api/rafflesService'
import { Trade } from 'modules/trades/api/tradesService'
import { DateInput } from 'utils/js/date'

/** What trades, loans and raffles have in common, which the API names differently for each. */
export interface Listing {
	type: FavoriteListingType
	/** Database id. */
	id: number
	/** On-chain id of the trade, loan or raffle. */
	listingId: number
	/** Loan ids are only unique per borrower. */
	borrower?: string
	owner: string
	comment?: string
	listedAt: DateInput
	cover?: NFT
	nfts: NFT[]
	/** Wallet a private trade is reserved for. */
	whitelistedAddress?: string
}

export const getTradeListing = ({ id, tradeId, tradeInfo }: Trade): Listing => {
	const { owner, additionalInfo, associatedAssets, whitelistedUsers } = tradeInfo

	return {
		type: 'trade',
		id,
		listingId: tradeId,
		owner,
		comment: additionalInfo?.ownerComment?.comment,
		listedAt: additionalInfo?.time,
		cover: additionalInfo?.tradePreview?.cw721Coin,
		nfts: getNFTs(associatedAssets),
		whitelistedAddress: whitelistedUsers?.[0],
	}
}

export const getLoanListing = ({
	id,
	loanId,
	borrower,
	loanInfo,
}: Loan): Listing => ({
	type: 'loan',
	id,
	listingId: loanId,
	borrower,
	owner: borrower,
	comment: loanInfo.comment,
	listedAt: loanInfo.listDate,
	cover: loanInfo.loanPreview?.cw721Coin,
	nfts: getNFTs(loanInfo.associatedAssets),
})

export const getRaffleListing = ({
	id,
	raffleId,
	raffleInfo,
}: Raffle): Listing => {
	const { owner, raffleOptions, allAssociatedAssets } = raffleInfo

	return {
		type: 'raffle',
		id,
		listingId: raffleId,
		owner,
		comment: raffleOptions?.comment,
		listedAt: raffleOptions?.raffleStartDate,
		cover: raffleOptions?.rafflePreview?.cw721Coin,
		nfts: getNFTs(allAssociatedAssets),
	}
}
