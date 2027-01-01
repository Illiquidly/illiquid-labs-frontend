import { LunaIcon } from 'assets/icons/mixed'
import { Link } from 'components/link'
import { Badge } from 'components/ui'
import { clamp } from 'lodash'
import { useTranslation } from 'next-i18next/pages'
import React from 'react'
import { LOAN_STATE } from 'services/api/loansService'
import { NFT } from 'services/api/walletNFTsService'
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
import LoanStateBadge from './LoanStateBadge'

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
	borrowAmount: number
	apr: number
	timeFrame: number
	isSmall?: boolean
	state: LOAN_STATE
	defaultThreshold?: number
	defaultPercentage?: number
}

function ListingCard({
	liked,
	verified,
	nfts,
	href,
	onLike,
	disabled,
	previewItemsLimit = 4,
	isSmall,
	timeFrame,
	apr,
	borrowAmount,
	state,
	defaultPercentage,
	defaultThreshold,
	...NFTProps
}: ListingCardProps) {
	const { name, collectionName, imageUrl } = NFTProps
	const { t } = useTranslation(['common', 'loans-listings'])

	const handleLikeClick = (event: React.MouseEvent<HTMLDivElement>) => {
		// disable link when clicking on like icon
		event.preventDefault()
		onLike(NFTProps)
	}

	const isInactiveLoan = [
		LOAN_STATE.Inactive,
		LOAN_STATE.Defaulted,
		LOAN_STATE.Ended,
	].includes(state)
	const progress = isInactiveLoan ? 0 : clamp(defaultPercentage ?? 0, 0, 100)
	const threshold = clamp(defaultThreshold ?? 0, 0, 100)
	const progressColorClass =
		progress > threshold ? 'bg-error200' : 'bg-success200'

	return (
		<div className='overflow-hidden'>
			<Link href={href} disabled={disabled}>
				<ListingCardContainer>
					<ListingCardImageChrome
						imageUrl={imageUrl}
						nfts={nfts}
						liked={liked}
						previewItemsLimit={previewItemsLimit}
						onLikeClick={handleLikeClick}
					/>
					<div className='relative mt-2 flex flex-col overflow-hidden rounded border-[1.34px] border-dark500'>
						<div
							className={`h-[4.8px] ${progressColorClass}`}
							style={{ width: `${progress}%` }}
						/>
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
							<LoanStateBadge loanState={state} />
						</ListingCardMetaRow>
					</div>
					<div className='flex h-16 flex-col gap-1.5'>
						<ListingAttributeCard>
							<div className='flex w-full justify-between'>
								<div className='flex flex-col'>
									<ListingAttributeName isSmall={isSmall}>
										{t('loan-listings:borrow')}
									</ListingAttributeName>
									<ListingAttributeValue isSmall={isSmall}>
										<OverflowTip>
											<div>{borrowAmount}</div>
										</OverflowTip>
										<div className='ml-2'>
											<LunaIcon />
										</div>
									</ListingAttributeValue>
								</div>
								<div className='flex flex-col'>
									<ListingAttributeName isSmall={isSmall}>
										{t('loan-listings:earn')}
									</ListingAttributeName>
									<ListingAttributeValue isSmall={isSmall}>
										<OverflowTip>
											<div>{t('loan-listings:apr', { apr })}</div>
										</OverflowTip>
									</ListingAttributeValue>
								</div>
								<div className='flex flex-col'>
									<ListingAttributeName isSmall={isSmall}>
										{t('loan-listings:time-frame')}
									</ListingAttributeName>
									<ListingAttributeValue isSmall={isSmall}>
										<OverflowTip>
											<div>{t('loan-listings:days', { count: timeFrame })}</div>
										</OverflowTip>
									</ListingAttributeValue>
								</div>
							</div>
						</ListingAttributeCard>
					</div>
				</ListingCardContainer>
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
	isSmall: false,
	defaultPercentage: 0,
	defaultThreshold: 0,
}

export default ListingCard
