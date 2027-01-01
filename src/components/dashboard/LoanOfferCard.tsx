import { VerifiedIcon } from 'assets/icons/16pt'
import { LunaIcon } from 'assets/icons/mixed'
import ImagePlaceholder from 'assets/images/ImagePlaceholder'
import { Link } from 'components/link'
import { LoanOffersTable } from 'components/loan-listing-details'
import { LoanStateBadge } from 'components/shared/loan/listing-card'
import { Badge, Button, OverflowTip } from 'components/ui'
import { clamp } from 'lodash'
import { useTranslation } from 'next-i18next/pages'
import React from 'react'
import { Loan, LOAN_STATE } from 'services/api/loansService'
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

interface LoanOfferCardProps extends NFT {
	verified?: boolean
	name?: string
	nfts: NFT[]
	href: string
	disabled?: boolean
	previewItemsLimit?: number
	borrowAmount: number
	apr: number
	timeFrame: number
	isSmall?: boolean
	loan?: Loan
	refetchLoan: () => void
	defaultThreshold?: number
	defaultPercentage?: number
	daysUntilDefault?: string
	state: LOAN_STATE
}

interface ProgressBarProps {
	progress: number
	threshold: number
}

/** Thin default-risk bar shown on dashboard loan offer cards. */
function ProgressBar({ progress, threshold }: ProgressBarProps) {
	const isOverThreshold = progress > threshold

	return (
		<div
			className={cn(
				'h-[4.8px]',
				isOverThreshold ? 'bg-error200' : 'bg-success200'
			)}
			style={{ width: `${progress ?? 0}%` }}
		/>
	)
}

function LoanOfferCard({
	verified,
	nfts,
	href,
	disabled,
	previewItemsLimit,
	borrowAmount,
	apr,
	timeFrame,
	isSmall,
	refetchLoan,
	loan,
	daysUntilDefault,
	defaultThreshold,
	defaultPercentage,
	state,
	...NFTProps
}: LoanOfferCardProps) {
	const { name, collectionName, imageUrl } = NFTProps
	const { t } = useTranslation(['common', 'loan-listings', 'dashboard'])
	const [showingOffers, setShowingOffers] = React.useState(false)
	const previewNfts = nfts || []
	const extraPreviewCount = previewNfts.slice(previewItemsLimit).length
	const hasEmptyImage = imageUrl?.every(img => img === '')
	const hasMultipleNfts = nfts.length > 1
	const isInactiveLoan = [
		LOAN_STATE.Inactive,
		LOAN_STATE.Defaulted,
		LOAN_STATE.Ended,
	].includes(state)
	const progress = isInactiveLoan ? 0 : clamp(defaultPercentage ?? 0, 0, 100)
	const threshold = clamp(defaultThreshold ?? 0, 0, 100)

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

					<div className='flex flex-col pb-3 pl-3 pr-3 sm:flex-1 sm:pb-0 sm:pl-[18px]'>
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
													{t('common:more-nfts', { count: nfts.length })}
												</Badge>
											</OverflowTip>
										</div>
									)}
									<LoanStateBadge loanState={state} />
								</div>
							</div>
						</OfferCardDescriptionSection>
						<div className='mb-3 flex'>
							<div className='relative mt-2 flex flex-1 flex-col overflow-hidden rounded border-[1.34px] border-solid border-dark500'>
								<ProgressBar progress={progress} threshold={threshold} />
							</div>
						</div>

						<div className='mt-auto mb-3 flex h-[130px] flex-col gap-1.5'>
							<OfferCardAttributeCard>
								<div className='flex w-full justify-between'>
									<div className='flex flex-col'>
										<OfferCardAttributeName isSmall={isSmall}>
											{t('dashboard:loans.borrow')}
										</OfferCardAttributeName>

										<OfferCardAttributeValue isSmall={isSmall}>
											<OverflowTip>
												<div>{borrowAmount}</div>
											</OverflowTip>

											<div className='ml-2'>
												<LunaIcon />
											</div>
										</OfferCardAttributeValue>
									</div>
									<div className='flex flex-col'>
										<OfferCardAttributeName isSmall={isSmall}>
											{t('dashboard:loans.earn')}
										</OfferCardAttributeName>

										<OfferCardAttributeValue isSmall={isSmall}>
											<OverflowTip>
												<div>{t('dashboard:loans.apr', { apr })}</div>
											</OverflowTip>
										</OfferCardAttributeValue>
									</div>
								</div>
							</OfferCardAttributeCard>
							<OfferCardAttributeCard>
								<div className='flex w-full justify-between'>
									<div className='flex flex-col'>
										<OfferCardAttributeName isSmall={isSmall}>
											{t('dashboard:loans.time-frame')}
										</OfferCardAttributeName>

										<OfferCardAttributeValue isSmall={isSmall}>
											<OverflowTip>
												<div>
													{t('dashboard:loans.days', { count: timeFrame })}
												</div>
											</OverflowTip>
										</OfferCardAttributeValue>
									</div>
									<div className='flex flex-col'>
										<OfferCardAttributeName isSmall={isSmall}>
											{t('dashboard:loans.days-until-default')}
										</OfferCardAttributeName>

										<OfferCardAttributeValue
											style={{ justifyContent: 'flex-end' }}
											isSmall={isSmall}
										>
											<OverflowTip>
												<div>
													{daysUntilDefault
														? t('dashboard:loans.days-estimated', {
																estimated: daysUntilDefault,
														  })
														: '-'}
												</div>
											</OverflowTip>
										</OfferCardAttributeValue>
									</div>
								</div>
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
						showingOffers && '!rounded-bl-none !rounded-br-none'
					)}
					variant={showingOffers ? 'dark' : 'primary'}
					onClick={() => setShowingOffers(prev => !prev)}
				>
					{t(`dashboard:loans:${showingOffers ? 'hide-offers' : 'see-offers'}`)}
				</Button>
			</div>
			{showingOffers && (
				<LoanOffersTable excludeTopBorder refetchLoan={refetchLoan} loan={loan} />
			)}
		</div>
	)
}

LoanOfferCard.defaultProps = {
	verified: false,
	name: '',
	disabled: false,
	previewItemsLimit: 4,
	isSmall: false,
	loan: undefined,
	defaultPercentage: 0,
	defaultThreshold: 0,
	daysUntilDefault: undefined,
}

export default LoanOfferCard
