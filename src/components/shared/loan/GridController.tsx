import React from 'react'
import { SupportedCollectionGetResponse } from 'services/api/supportedCollectionsService'
import * as ROUTES from 'constants/routes'

import { FavoriteLoanResponse } from 'services/api/favoriteLoansService'
import { Loan } from 'services/api/loansService'
import { NFT } from 'services/api/walletNFTsService'
import { BLOCKS_PER_DAY } from 'constants/core'
import useFavoriteLoanMutations from 'hooks/query/useFavoriteLoanMutations'
import useLatestBlockHeight from 'hooks/query/useLatestBlockHeight'
import { calculateRangePercentage } from 'utils/js/calculateRangePercentage'
import { GRID_TYPE, ListingGrid } from '../listing-grid'
import { ListingCard } from './listing-card'

export { GRID_TYPE }

interface GridControllerProps {
	loans: Loan[]
	gridType?: GRID_TYPE
	verifiedCollections?: SupportedCollectionGetResponse[]
	isLoading?: boolean
	favoriteLoans?: FavoriteLoanResponse[]
}

function GridController({
	loans,
	gridType = GRID_TYPE.SMALL,
	verifiedCollections = [],
	isLoading,
	favoriteLoans,
}: GridControllerProps) {
	const { data: latestBlockHeight } = useLatestBlockHeight()

	const { toggleFavoriteLoan } = useFavoriteLoanMutations()

	return (
		<ListingGrid gridType={gridType} isLoading={isLoading}>
			{loans.map(
				({
					id,
					loanId,
					borrower,
					loanInfo: {
						terms,
						loanPreview,
						associatedAssets,
						activeOffer,
						state,
						startBlock,
					},
				}) => {
					const defaultBlock =
						(startBlock ?? 0) + (activeOffer?.offerInfo?.terms?.durationInBlocks ?? 0)

					const liked = Boolean(
						(favoriteLoans ?? []).find(favoriteLoan =>
							favoriteLoan.loans.some(loan => loan.id === id)
						)
					)

					const toggleLike = () => {
						toggleFavoriteLoan(loanId, borrower, liked)
					}

					return (
						<div key={`${loanId}_${borrower}`}>
							<ListingCard
								onLike={toggleLike}
								state={state}
								description={loanPreview?.cw721Coin?.description ?? ''}
								attributes={loanPreview?.cw721Coin?.attributes ?? []}
								tokenId={loanPreview?.cw721Coin?.tokenId ?? ''}
								collectionAddress={loanPreview?.cw721Coin?.collectionAddress ?? ''}
								href={`${ROUTES.LOAN_LISTING_DETAILS}?loanId=${loanId}&borrower=${borrower}`}
								nfts={(associatedAssets || [])
									.filter(nft => nft.cw721Coin)
									.map(({ cw721Coin }) => cw721Coin as NFT)}
								imageUrl={loanPreview?.cw721Coin?.imageUrl ?? []}
								name={loanPreview?.cw721Coin?.name ?? ''}
								liked={liked}
								apr={Number(
									activeOffer?.offerInfo?.terms?.interestRate ?? terms?.interestRate ?? 0
								)}
								borrowAmount={Number(
									activeOffer?.offerInfo?.terms?.principle?.amount ??
										terms?.principle.amount ??
										0
								)}
								defaultPercentage={
									startBlock
										? calculateRangePercentage(
												Number(latestBlockHeight) ?? 0,
												startBlock ?? 0,
												defaultBlock ?? 0
										  )
										: 0
								}
								defaultThreshold={90}
								timeFrame={Math.floor(
									Number(
										(activeOffer?.offerInfo?.terms?.durationInBlocks ??
											terms?.durationInBlocks) / BLOCKS_PER_DAY
									)
								)}
								verified={verifiedCollections.some(
									({ collectionAddress }) =>
										loanPreview?.cw721Coin?.collectionAddress === collectionAddress
								)}
								collectionName={loanPreview?.cw721Coin?.collectionName || ''}
								isSmall={gridType === GRID_TYPE.BIG}
							/>
						</div>
					)
				}
			)}
		</ListingGrid>
	)
}

GridController.defaultProps = {
	gridType: GRID_TYPE.SMALL,
	verifiedCollections: [],
	isLoading: false,
	favoriteLoans: [],
}

export default GridController
