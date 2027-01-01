import type { Metadata } from 'next'

import { NFT } from 'modules/nfts/types'
import { getLoan, getRaffle, getTrade } from './listings'
import { getSearchParam, SearchParams } from './searchParams'

interface Params {
	kind: 'Trade' | 'Loan' | 'Raffle'
	nft?: NFT
}

/** Title and preview image of a listing, for browser tabs and shared links. */
const getListingMetadata = ({ kind, nft }: Params): Metadata => {
	if (!nft?.name) {
		return { title: kind }
	}

	const title = `${nft.name} – ${kind}`
	const description = `${kind} of ${nft.name} from ${nft.collectionName} on Illiquid Labs.`
	const image = nft.imageUrl?.find(Boolean)

	return {
		title,
		description,
		openGraph: { title, description, images: image ? [image] : undefined },
	}
}

export const getTradeMetadata = async (searchParams: SearchParams) => {
	const trade = await getTrade(await getSearchParam(searchParams, 'tradeId'))
	const isPrivate = Boolean(trade?.tradeInfo.whitelistedUsers?.length)

	return getListingMetadata({
		kind: 'Trade',
		// A private trade doesn't show what it is about in shared links.
		nft: isPrivate
			? undefined
			: trade?.tradeInfo.additionalInfo.tradePreview?.cw721Coin,
	})
}

export const getLoanMetadata = async (searchParams: SearchParams) => {
	const loan = await getLoan(
		await getSearchParam(searchParams, 'loanId'),
		await getSearchParam(searchParams, 'borrower'),
	)

	return getListingMetadata({
		kind: 'Loan',
		nft: loan?.loanInfo.loanPreview?.cw721Coin,
	})
}

export const getRaffleMetadata = async (searchParams: SearchParams) => {
	const raffle = await getRaffle(await getSearchParam(searchParams, 'raffleId'))

	return getListingMetadata({
		kind: 'Raffle',
		nft: raffle?.raffleInfo.raffleOptions?.rafflePreview?.cw721Coin,
	})
}
