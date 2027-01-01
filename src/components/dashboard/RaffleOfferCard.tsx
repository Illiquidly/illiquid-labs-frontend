import { VerifiedIcon } from 'assets/icons/16pt'
import { LunaIcon } from 'assets/icons/mixed'
import ImagePlaceholder from 'assets/images/ImagePlaceholder'
import { Link } from 'components/link'
import { RaffleParticipantsTable } from 'components/raffle-listing-details'
import RaffleStateBadge from 'components/shared/raffle/listing-card/RaffleStateBadge'
import { Badge, Button, OverflowTip } from 'components/ui'
import React from 'react'
import { Raffle, RAFFLE_STATE } from 'services/api/rafflesService'
import { NFT } from 'services/api/walletNFTsService'
import { cn } from 'utils/cn'

import {
	OfferCardAttributeCard,
	OfferCardAttributeName,
	OfferCardAttributeValue,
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
import { fromNow, isAfter } from 'utils/js/date'
import { formatTicketsRemaining } from 'utils/js/formatTicketsRemaining'

interface RaffleOfferCardProps extends NFT {
	isSmall?: boolean
	verified?: boolean
	name?: string
	nfts: NFT[]
	href: string
	disabled?: boolean
	lookingForItemsLimit?: number
	previewItemsLimit?: number
	ticketPrice: string
	ticketCurrency: string
	ticketNumber?: number | null
	ticketsSold: number
	endsIn: Date
	raffle: Raffle
	state: RAFFLE_STATE
}

function RaffleOfferCard({
	verified = false,
	nfts,
	href,
	isSmall = false,
	disabled = false,
	previewItemsLimit = 4,
	ticketPrice,
	ticketCurrency,
	ticketNumber,
	ticketsSold,
	endsIn,
	raffle,
	state,
	...NFTProps
}: RaffleOfferCardProps) {
	const { name = '', collectionName, imageUrl } = NFTProps
	const [showingParticipants, setShowingParticipants] = React.useState(false)
	const previewNfts = nfts || []
	const extraPreviewCount = previewNfts.slice(previewItemsLimit).length
	const hasEmptyImage = imageUrl?.every(img => img === '')
	const hasMultipleNfts = nfts.length > 1
	const raffleHasEnded = isAfter(new Date(), endsIn)
	const endsInLabel = raffleHasEnded ? 'ended' : 'ends-in'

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

					<div className='flex flex-col pb-3 pl-3 pr-3 sm:flex-1 sm:pb-0 sm:pl-4.5'>
						<OfferCardDescriptionSection>
							<div className='flex'>
								<div className='flex flex-1'>
									<OverflowTip>
										<OfferCardTitle>{name}</OfferCardTitle>
									</OverflowTip>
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
													{`${nfts.length} NFTs`}
												</Badge>
											</OverflowTip>
										</div>
									)}
								</div>
								<RaffleStateBadge raffleState={state} />
							</div>
						</OfferCardDescriptionSection>
						<div className='mt-auto mb-3 flex h-[130px] flex-col gap-1.5'>
							<OfferCardAttributeCard>
								<div className='flex w-full justify-between'>
									<div className='flex flex-col'>
										<OfferCardAttributeName isSmall={isSmall}>
											{"Price/Ticket"}
										</OfferCardAttributeName>

										<OfferCardAttributeValue isSmall={isSmall}>
											<OverflowTip>
												<div>{`${ticketPrice} ${ticketCurrency}`} </div>
											</OverflowTip>

											<div className='ml-2'>
												<LunaIcon />
											</div>
										</OfferCardAttributeValue>
									</div>
									<div className='flex flex-col'>
										<OfferCardAttributeName isSmall={isSmall}>
											{"Remaining"}
										</OfferCardAttributeName>

										<OfferCardAttributeValue isSmall={isSmall}>
											<OverflowTip>
												<div>{formatTicketsRemaining(ticketsSold, ticketNumber)}</div>
											</OverflowTip>
										</OfferCardAttributeValue>
									</div>
								</div>
							</OfferCardAttributeCard>
							<OfferCardAttributeCard>
								<OfferCardAttributeName isSmall={isSmall}>
									{(endsInLabel === 'ended' ? 'Ended' : 'Ends in')}
								</OfferCardAttributeName>
								<OfferCardAttributeValue isSmall={isSmall}>
									{fromNow(endsIn)}
								</OfferCardAttributeValue>
							</OfferCardAttributeCard>
						</div>
					</div>
				</OfferCardContainer>
			</Link>

			<div className='flex max-h-10 flex-1'>
				<Button
					fullWidth
					className={cn(
						'!rounded-tl-none !rounded-tr-none',
						showingParticipants && '!rounded-bl-none !rounded-br-none'
					)}
					variant={showingParticipants ? 'dark' : 'primary'}
					onClick={() => setShowingParticipants(prev => !prev)}
				>
					{(showingParticipants ? 'Hide Participants' : 'View Participants')}
				</Button>
			</div>
			{showingParticipants && (
				<RaffleParticipantsTable excludeTopBorder raffle={raffle} />
			)}
		</div>
	)
}


export default RaffleOfferCard
