import { useState } from 'react'

import { AirdropNFT } from 'app/send/types'

const PAGE_SIZE = 10

/** First rows of an airdrop, as a paginated list that can load more of them. */
export const useVisibleRecipients = (nfts: AirdropNFT[]) => {
	const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

	return {
		items: nfts.slice(0, visibleCount),
		hasNextPage: visibleCount < nfts.length,
		isFetchingNextPage: false,
		loadMore: () => setVisibleCount(visibleCount + PAGE_SIZE),
	}
}
