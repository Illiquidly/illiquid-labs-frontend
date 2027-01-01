import { AvatarIcon, LunaIcon } from 'assets/icons/mixed'
import { Link } from 'components/link'
import { Badge } from 'components/ui'
import useNameService from 'hooks/useNameService'
import moment from 'moment'
import { useTranslation } from 'next-i18next/pages'
import React from 'react'
import { Img } from 'react-image'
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
	ticketNumber: number
	totalVolume: number
	ticketsRemaining: number
	endsIn: Date
	isSmall?: boolean
	state: RAFFLE_STATE
}

function ListingCard({
	winner,
	liked,
	verified,
	nfts,
	href,
	onLike,
	disabled,
	previewItemsLimit = 4,
	ticketPrice,
	ticketCurrency,
	ticketNumber,
	totalVolume,
	ticketsRemaining,
	endsIn,
	isSmall,
	state,
	...NFTProps
}: ListingCardProps) {
	const { name, collectionName, imageUrl } = NFTProps
	const { t } = useTranslation(['common', 'raffle-listings'])

	const [nameServiceResolution] = useNameService(winner ? [winner] : [])

	const handleLikeClick = (event: React.MouseEvent<HTMLDivElement>) => {
		// disable link when clicking on like icon
		event.preventDefault()
		onLike(NFTProps)
	}

	const endsInLabel = moment().isAfter(endsIn) ? 'ended' : 'ends-in'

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
						<div className='absolute -left-[14px] -bottom-[11.39px] h-[22.78px] w-[12.39px] rounded-r-[22.78px] border-[1.34px] border-l-0 border-dark500 bg-dark100' />
						<div className='absolute -right-[14px] -bottom-[11.39px] h-[22.78px] w-[12.39px] rounded-l-[22.78px] border-[1.34px] border-r-0 border-dark500 bg-dark100' />
					</div>
					<div className='mt-2 flex h-[62px] flex-col justify-end'>
						<ListingCardNameRow name={name} />
						<ListingCardMetaRow collectionName={collectionName} verified={verified}>
							{Boolean(nfts.length > 1) && (
								<div className='ml-1 flex max-h-[18px]'>
									<OverflowTip>
										<Badge className='bg-primary200'>
											{t('common:more-nfts', { count: nfts.length })}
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
											{t('raffle-listings:price-ticket')}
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
											{t('raffle-listings:remaining')}
										</ListingAttributeName>
										<ListingAttributeValue isSmall={isSmall}>
											<OverflowTip>
												<div>{`${ticketsRemaining} / ${ticketNumber}`}</div>
											</OverflowTip>
										</ListingAttributeValue>
									</div>
								</div>
							</ListingAttributeCard>
							<ListingAttributeCard>
								<div className='flex w-full justify-between'>
									<div className='flex flex-col'>
										<ListingAttributeName isSmall={isSmall}>
											{t(`raffle-listings:${endsInLabel}`)}
										</ListingAttributeName>
										<ListingAttributeValue isSmall={isSmall}>
											{moment(endsIn).fromNow()}
										</ListingAttributeValue>
									</div>
									<div className='flex flex-col'>
										<ListingAttributeName isSmall={isSmall} alignEnd>
											{t(`raffle-listings:total-volume`)}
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
					<div className='flex h-[130px] flex-col justify-between rounded-b-[9.25px] bg-primary100 px-2.5 py-[18px]'>
						<div className='flex h-[34px] w-full items-center justify-center gap-1 rounded bg-primary200'>
							<div>🎊</div>
							<div>🥳</div>
							<div className="text-center font-['Inter'] text-base font-semibold not-italic leading-[19px]">
								{t('raffle-listings:raffle-winner')}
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

ListingCard.defaultProps = {
	liked: false,
	verified: false,
	name: '',
	disabled: false,
	lookingForItemsLimit: 4,
	previewItemsLimit: 4,
	winner: '',
	isSmall: false,
}

export default ListingCard
