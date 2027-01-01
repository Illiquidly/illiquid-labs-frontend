import TradeIcon from 'assets/icons/mixed/components/TradeIcon'
import { Link } from 'components/link'
import { Badge } from 'components/ui'
import { useTranslation } from 'next-i18next/pages'
import React from 'react'
import { TRADE_STATE } from 'services/api/tradesService'
import { Collection, NFT } from 'services/api/walletNFTsService'
import { OverflowTip } from '../../../ui/overflow-tip'
import {
	ListingCardContainer,
	ListingCardImageChrome,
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
	liked,
	verified,
	lookingFor,
	nfts,
	href,
	onLike,
	disabled,
	unavailable,
	unavailableText,
	lookingForItemsLimit = 3,
	previewItemsLimit = 4,
	isPrivate,
	hasLookingFor = true,
	state,
	...NFTProps
}: ListingCardProps) {
	const { name, collectionName, imageUrl } = NFTProps
	const { t } = useTranslation('common')

	const handleLikeClick = (event: React.MouseEvent<HTMLDivElement>) => {
		// disable link when clicking on like icon
		event.preventDefault()
		onLike(NFTProps)
	}

	return (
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
				<div className='mt-3 flex h-[62px] flex-col justify-end'>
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
									<Badge className='bg-primary200'>
										{t('common:more-nfts', { count: nfts.length })}
									</Badge>
								</OverflowTip>
							</div>
						)}
						<TradeStateBadge tradeState={state} />
					</ListingCardMetaRow>
				</div>
				<LookingFor
					lookingFor={lookingFor}
					lookingForItemsLimit={lookingForItemsLimit}
					hasLookingFor={hasLookingFor}
				/>
			</ListingCardContainer>
		</Link>
	)
}

ListingCard.defaultProps = {
	liked: false,
	verified: false,
	name: '',
	lookingFor: undefined,
	disabled: false,
	unavailable: false,
	unavailableText: '',
	lookingForItemsLimit: 4,
	previewItemsLimit: 4,
	isPrivate: false,
	hasLookingFor: true,
}

export default ListingCard
