import TradeIcon from 'assets/icons/mixed/components/TradeIcon'
import { Link } from 'components/link'
import { Badge } from 'components/ui'
import React from 'react'
import { TRADE_STATE } from 'services/api/tradesService'
import { Collection, NFT } from 'services/api/walletNFTsService'
import { OverflowTip } from '../../../ui/overflow-tip'
import {
	ListingCardContainer,
	ListingCardImageChrome,
	ListingCardInfo,
	ListingCardMetaRow,
	ListingCardNameRow,
	ListingCardUnavailableOverlay,
} from '../../listing-card'
import { LookingFor } from '../looking-for'
import TradeStateBadge from '../TradeStateBadge'

interface ListingCardProps extends NFT {
	liked?: boolean
	verified?: boolean
	name?: string
	lookingFor?: (Partial<Collection> & {
		currency?: string
		amount?: string
	})[]
	nfts: NFT[]
	href: string
	onLike: (nft: NFT) => void
	disabled?: boolean
	unavailable?: boolean
	unavailableText?: string
	lookingForItemsLimit?: number
	previewItemsLimit?: number
	isPrivate?: boolean
	hasLookingFor?: boolean
	state: TRADE_STATE
}

function ListingCard({
	liked = false,
	verified = false,
	lookingFor,
	nfts,
	href,
	onLike,
	disabled = false,
	unavailable = false,
	unavailableText = '',
	lookingForItemsLimit = 3,
	previewItemsLimit = 4,
	isPrivate = false,
	hasLookingFor = true,
	state,
	...NFTProps
}: ListingCardProps) {
	const { name = '', collectionName, imageUrl } = NFTProps

	const handleLikeClick = (event: React.MouseEvent<HTMLDivElement>) => {
		// disable link when clicking on like icon
		event.preventDefault()
		onLike(NFTProps)
	}

	return (
		<div className='h-full [&>a]:block [&>a]:h-full'>
			<Link href={href} disabled={disabled}>
				<ListingCardContainer unavailable={unavailable} hasShadow>
				{unavailable && (
					<ListingCardUnavailableOverlay>
						{unavailableText}
					</ListingCardUnavailableOverlay>
				)}
				<ListingCardImageChrome
					imageUrl={imageUrl}
					nfts={nfts}
					liked={liked}
					previewItemsLimit={previewItemsLimit}
					onLikeClick={handleLikeClick}
				/>
				<ListingCardInfo className='mt-3'>
					<ListingCardNameRow
						name={name}
						trailing={
							<div className='flex gap-1'>
								{isPrivate && (
									<div className='flex h-8 w-[29px] items-center justify-center rounded-lg bg-dark400 text-gray1000 backdrop-blur-[24px]'>
										<TradeIcon />
									</div>
								)}
							</div>
						}
					/>
					<ListingCardMetaRow collectionName={collectionName} verified={verified}>
						{Boolean(nfts.length > 1) && (
							<div className='ml-1 flex max-h-[18px]'>
								<OverflowTip>
									<Badge className='bg-primary200'>{`${nfts.length} NFTs`}</Badge>
								</OverflowTip>
							</div>
						)}
						<TradeStateBadge tradeState={state} />
					</ListingCardMetaRow>
				</ListingCardInfo>
				<div className='mt-auto'>
					<LookingFor
						lookingFor={lookingFor ?? []}
						lookingForItemsLimit={lookingForItemsLimit}
						hasLookingFor={hasLookingFor}
					/>
				</div>
				</ListingCardContainer>
			</Link>
		</div>
	)
}

export default ListingCard
