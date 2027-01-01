import { VerifiedIcon } from 'assets/icons/16pt'
import TradeIcon from 'assets/icons/mixed/components/TradeIcon'
import ImagePlaceholder from 'assets/images/ImagePlaceholder'
import { Link } from 'components/link'
import { LookingFor, TradeStateBadge } from 'components/shared/trade'
import { CounterOffersTable } from 'components/trade-listing-details'
import { Badge, Button, OverflowTip } from 'components/ui'
import { useTranslation } from 'next-i18next/pages'
import React from 'react'
import { Trade, TRADE_STATE } from 'services/api/tradesService'
import { Collection, NFT } from 'services/api/walletNFTsService'
import { cn } from 'utils/cn'

import {
	OfferCardBottomImageArea,
	OfferCardContainer,
	OfferCardDescriptionSection,
	OfferCardImage,
	OfferCardImageSection,
	OfferCardPreviewImage,
	OfferCardPreviewImageContainer,
	OfferCardPreviewNFTsSection,
	OfferCardSubtitle,
	OfferCardTitle,
} from './offer-card'

interface TradeOfferCardProps extends NFT {
	verified?: boolean
	name?: string
	lookingFor?: (Partial<Collection> & {
		currency?: string
		amount?: string
	})[]
	nfts: NFT[]
	href: string
	disabled?: boolean
	lookingForItemsLimit?: number
	previewItemsLimit?: number
	isPrivate?: boolean
	hasLookingFor?: boolean
	refetchTrade: () => void
	trade: Trade
	state: TRADE_STATE
}

function TradeOfferCard({
	verified,
	lookingFor,
	nfts,
	href,
	disabled,
	lookingForItemsLimit = 3,
	previewItemsLimit = 4,
	isPrivate,
	hasLookingFor = true,
	trade,
	state,
	refetchTrade,
	...NFTProps
}: TradeOfferCardProps) {
	const { name, collectionName, imageUrl } = NFTProps
	const { t } = useTranslation('common')
	const [showingCounterTrades, setShowingCounterTrades] = React.useState(false)
	const previewNfts = nfts || []
	const extraPreviewCount = previewNfts.slice(previewItemsLimit).length
	const hasEmptyImage = imageUrl?.every(img => img === '')
	const hasMultipleNfts = nfts.length > 1

	return (
		<div className='flex flex-col'>
			<Link href={href} disabled={disabled}>
				<OfferCardContainer>
					<OfferCardImageSection>
						{hasEmptyImage ? (
							<ImagePlaceholder width='61.56px' height='57.87px' />
						) : (
							<OfferCardImage src={imageUrl ?? []} />
						)}

						{previewNfts.length ? (
							<OfferCardBottomImageArea>
								<OfferCardPreviewNFTsSection>
									{previewNfts.slice(0, previewItemsLimit).map(nft => {
										const previewKey = `${nft.collectionAddress}_${nft.tokenId}`
										const hasEmptyPreview = nft?.imageUrl?.every(img => img === '')

										return (
											<OfferCardPreviewImageContainer key={previewKey}>
												{hasEmptyPreview ? (
													<ImagePlaceholder width='18px' height='18px' />
												) : (
													<OfferCardPreviewImage src={nft?.imageUrl ?? []} />
												)}
											</OfferCardPreviewImageContainer>
										)
									})}
									{extraPreviewCount ? `+${extraPreviewCount}` : ''}
								</OfferCardPreviewNFTsSection>
							</OfferCardBottomImageArea>
						) : null}
					</OfferCardImageSection>
					<div className='pl-3 pr-3 sm:flex-1 sm:pl-[18px]'>
						<OfferCardDescriptionSection>
							<div className='flex'>
								<div className='flex flex-1'>
									<OverflowTip>
										<OfferCardTitle>{name}</OfferCardTitle>
									</OverflowTip>
								</div>

								<div className='flex gap-1'>
									{isPrivate && (
										<div className='flex h-8 w-[29px] items-center justify-center rounded-lg bg-dark400 text-gray1000 backdrop-blur-[24px]'>
											<TradeIcon />
										</div>
									)}
								</div>
							</div>
							<div className='flex items-center'>
								<OverflowTip>
									<OfferCardSubtitle>{collectionName}</OfferCardSubtitle>
								</OverflowTip>

								{verified && (
									<div className='ml-1 mt-1.5'>
										<VerifiedIcon width='17.27px' height='17.27px' />
									</div>
								)}
								<div className='ml-auto flex'>
									{hasMultipleNfts && (
										<div className='ml-1 flex max-h-[18px]'>
											<OverflowTip>
												<Badge bg='primary200'>
													{t('common:more-nfts', { count: nfts.length })}
												</Badge>
											</OverflowTip>
										</div>
									)}
									<TradeStateBadge tradeState={state} />
								</div>
							</div>
						</OfferCardDescriptionSection>
						<LookingFor
							lookingFor={lookingFor}
							lookingForItemsLimit={lookingForItemsLimit}
							hasLookingFor={hasLookingFor}
						/>
					</div>
				</OfferCardContainer>
			</Link>
			<div className='flex max-h-10 flex-1'>
				<Button
					fullWidth
					className={cn(
						'!rounded-tl-none !rounded-tr-none',
						showingCounterTrades && '!rounded-bl-none !rounded-br-none'
					)}
					variant={showingCounterTrades ? 'dark' : 'primary'}
					onClick={() => setShowingCounterTrades(prev => !prev)}
				>
					{t(
						`dashboard:trades:${showingCounterTrades ? 'hide-offers' : 'see-offers'}`
					)}
				</Button>
			</div>
			{showingCounterTrades && (
				<CounterOffersTable
					excludeTopBorder
					refetchTrade={refetchTrade}
					trade={trade}
				/>
			)}
		</div>
	)
}

TradeOfferCard.defaultProps = {
	verified: false,
	name: '',
	lookingFor: undefined,
	disabled: false,
	lookingForItemsLimit: 4,
	previewItemsLimit: 4,
	isPrivate: false,
	hasLookingFor: true,
}

export default TradeOfferCard
