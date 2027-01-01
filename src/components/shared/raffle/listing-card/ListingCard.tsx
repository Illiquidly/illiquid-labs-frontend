import { AvatarIcon, LunaIcon } from 'assets/icons/mixed'
import { Link } from 'components/link'
import { Badge } from 'components/ui'
import useNameService from 'hooks/useNameService'
import React from 'react'
import { FallbackImage as Img } from 'components/ui/fallback-image'
import { RAFFLE_STATE } from 'services/api/rafflesService'
import { NFT } from 'services/api/walletNFTsService'
import { fromIPFSImageURLtoImageURL } from 'utils/blockchain/ipfs'
import getShortText from 'utils/js/getShortText'
import { OverflowTip } from '../../../ui/overflow-tip'
import {
	ListingAttributeCard,
	ListingAttributeName,
	ListingAttributeValue,
	ListingCardContainer,
	ListingCardImageChrome,
	ListingCardMetaRow,
	ListingCardNameRow,
} from '../../listing-card'
import RaffleStateBadge from './RaffleStateBadge'
import { fromNow, isAfter } from 'utils/js/date'
import { formatTicketsRemaining } from 'utils/js/formatTicketsRemaining'

interface ListingCardProps extends NFT {
	liked?: boolean
	verified?: boolean
	name?: string
	nfts: NFT[]
	href: string
	onLike: (nft: NFT) => void
	disabled?: boolean
	lookingForItemsLimit?: number
	previewItemsLimit?: number
	winner?: string
	ticketPrice: number
	ticketCurrency: string
	ticketNumber?: number | null
	totalVolume: number
	ticketsRemaining: number
	endsIn: Date
	isSmall?: boolean
	state: RAFFLE_STATE
}

function ListingCard({
	winner = '',
	liked = false,
	verified = false,
	nfts,
	href,
	onLike,
	disabled = false,
	previewItemsLimit = 4,
	ticketPrice,
	ticketCurrency,
	ticketNumber,
	totalVolume,
	ticketsRemaining,
	endsIn,
	isSmall = false,
	state,
	...NFTProps
}: ListingCardProps) {
	const { name = '', collectionName, imageUrl } = NFTProps

	const [nameServiceResolution] = useNameService(winner ? [winner] : [])

	const handleLikeClick = (event: React.MouseEvent<HTMLDivElement>) => {
		// disable link when clicking on like icon
		event.preventDefault()
		onLike(NFTProps)
	}

	const endsInLabel = isAfter(new Date(), endsIn) ? 'ended' : 'ends-in'

	return (
		<div className='overflow-hidden'>
			<Link href={href} disabled={disabled}>
				<ListingCardContainer hasNoBottomRadius={!!winner}>
					<ListingCardImageChrome
						imageUrl={imageUrl}
						nfts={nfts}
						liked={liked}
						previewItemsLimit={previewItemsLimit}
						onLikeClick={handleLikeClick}
					/>
					<div className='relative mt-2 flex flex-col px-3'>
						<div className='h-[0.8px] w-full bg-[rgba(57,94,113,0.2)]' />
						<div className='absolute -left-[14px] -bottom-[11.39px] h-[22.78px] w-[12.39px] rounded-r-[22.78px] border-[1.5px] border-l-0 border-dark500 bg-dark100' />
						<div className='absolute -right-[14px] -bottom-[11.39px] h-[22.78px] w-[12.39px] rounded-l-[22.78px] border-[1.5px] border-r-0 border-dark500 bg-dark100' />
					</div>
					<div className='mt-2 flex h-[62px] flex-col justify-end'>
						<ListingCardNameRow name={name} />
						<ListingCardMetaRow collectionName={collectionName} verified={verified}>
							{Boolean(nfts.length > 1) && (
								<div className='ml-1 flex max-h-[18px]'>
									<OverflowTip>
										<Badge className='bg-primary200'>
											{`${nfts.length} NFTs`}
										</Badge>
									</OverflowTip>
								</div>
							)}
							<RaffleStateBadge raffleState={state} />
						</ListingCardMetaRow>
					</div>
					{!winner && (
						<div className='flex h-[130px] flex-col gap-1.5'>
							<ListingAttributeCard>
								<div className='flex w-full justify-between'>
									<div className='flex flex-col'>
										<ListingAttributeName isSmall={isSmall}>
											{"Price/Ticket"}
										</ListingAttributeName>
										<ListingAttributeValue isSmall={isSmall}>
											<OverflowTip>
												<div>{`${ticketPrice} ${ticketCurrency}`} </div>
											</OverflowTip>
											<div className='ml-2'>
												<LunaIcon />
											</div>
										</ListingAttributeValue>
									</div>
									<div className='flex flex-col'>
										<ListingAttributeName isSmall={isSmall} alignEnd>
											{"Remaining"}
										</ListingAttributeName>
										<ListingAttributeValue isSmall={isSmall}>
											<OverflowTip>
												<div>{formatTicketsRemaining(ticketsRemaining, ticketNumber)}</div>
											</OverflowTip>
										</ListingAttributeValue>
									</div>
								</div>
							</ListingAttributeCard>
							<ListingAttributeCard>
								<div className='flex w-full justify-between'>
									<div className='flex flex-col'>
										<ListingAttributeName isSmall={isSmall}>
											{(endsInLabel === 'ended' ? 'Ended' : 'Ends in')}
										</ListingAttributeName>
										<ListingAttributeValue isSmall={isSmall}>
											{fromNow(endsIn)}
										</ListingAttributeValue>
									</div>
									<div className='flex flex-col'>
										<ListingAttributeName isSmall={isSmall} alignEnd>
											{"Volume"}
										</ListingAttributeName>
										<ListingAttributeValue isSmall={isSmall}>
											{`${totalVolume.toFixed(2)} ${ticketCurrency}`}
										</ListingAttributeValue>
									</div>
								</div>
							</ListingAttributeCard>
						</div>
					)}
				</ListingCardContainer>
				{winner && (
					<div className='flex h-[130px] flex-col justify-between rounded-b-card bg-primary100 px-2.5 py-4.5'>
						<div className='flex h-[34px] w-full items-center justify-center gap-1 rounded bg-primary200'>
							<div>🎊</div>
							<div>🥳</div>
							<div className="text-center font-['Inter'] text-base font-semibold not-italic leading-[19px]">
								{"Raffler Winner!"}
							</div>
							<div>🥳</div>
							<div>🎊</div>
						</div>
						<div className='flex items-center gap-2.5'>
							<div className='flex h-[34px] w-[34px] flex-col items-center justify-center overflow-hidden rounded-lg p-0'>
								{nameServiceResolution?.extension?.image ? (
									<Img
										src={fromIPFSImageURLtoImageURL(
											nameServiceResolution?.extension?.image
										)}
										className='min-h-full min-w-full'
									/>
								) : (
									<AvatarIcon width='100%' height='100%' />
								)}
							</div>
							<div className='flex flex-col justify-center'>
								<div className="font-['Inter'] text-sm font-semibold not-italic leading-[17px] text-gray1000">
									{nameServiceResolution?.extension?.name ?? ''}
								</div>
								<div className="text-center font-['Inter'] text-base font-semibold not-italic leading-[19px] text-gray700">
									{getShortText(winner, 10)}
								</div>
							</div>
						</div>
					</div>
				)}
			</Link>
		</div>
	)
}


export default ListingCard
