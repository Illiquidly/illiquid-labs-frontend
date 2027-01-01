import { VerifiedIcon } from 'assets/icons/16pt'
import { HeartFilledIcon, HeartIcon } from 'assets/icons/mixed'
import ImagePlaceholder from 'assets/images/ImagePlaceholder'
import { OverflowTip } from 'components/ui/overflow-tip'
import React from 'react'
import { FallbackImage as Img } from 'components/ui/fallback-image'
import { NFT } from 'services/api/walletNFTsService'
import { cn } from 'utils/cn'

interface ListingCardContainerProps {
	unavailable?: boolean
	hasNoBottomRadius?: boolean
	hasShadow?: boolean
	children: React.ReactNode
}

/** Outer listing card shell shared by trade, loan, and raffle cards. */
export function ListingCardContainer({
	unavailable,
	hasNoBottomRadius,
	hasShadow,
	children,
}: ListingCardContainerProps) {
	return (
		<div
			className={cn(
				'relative flex h-full w-full cursor-pointer flex-col p-3',
				unavailable
					? 'rounded-none border-[1.5px] border-transparent bg-transparent shadow-none'
					: 'rounded-card border-[1.5px] border-dark500 bg-secondary500',
				hasShadow &&
					!unavailable &&
					'shadow-[0px_1px_3px_rgba(16,24,40,0.1),0px_1px_2px_rgba(16,24,40,0.06)]',
				hasNoBottomRadius && 'rounded-b-none border-b-0',
			)}
		>
			{children}
		</div>
	)
}

interface ListingCardImageChromeProps {
	imageUrl?: string[]
	nfts: NFT[]
	liked?: boolean
	previewItemsLimit?: number
	onLikeClick: (event: React.MouseEvent<HTMLDivElement>) => void
}

/** Square NFT image, like control, and extra-NFT previews used on listing cards. */
export function ListingCardImageChrome({
	imageUrl,
	nfts,
	liked,
	previewItemsLimit = 4,
	onLikeClick,
}: ListingCardImageChromeProps) {
	const extraPreviewCount = (nfts || []).slice(previewItemsLimit).length
	const hasEmptyImage = imageUrl?.every(img => img === '')

	return (
		<div className='relative flex aspect-square items-center justify-center overflow-hidden rounded-lg bg-neutral900'>
			{hasEmptyImage ? (
				<ImagePlaceholder width='61.56px' height='57.87px' />
			) : (
				<Img
					src={imageUrl ?? []}
					className='absolute z-listing-img max-h-full max-w-full overflow-hidden transition-transform duration-200 hover:scale-[1.02]'
				/>
			)}
			<div
				className='absolute -right-1.5 -top-1.5 z-listing-overlay p-5.5'
				onClick={onLikeClick}
			>
				<div className='flex h-[30px] w-[30px] items-center justify-center rounded bg-[rgba(0,0,0,0.3)] backdrop-blur-[24px]'>
					{liked ? (
						<HeartFilledIcon width='18px' height='15.24px' />
					) : (
						<HeartIcon width='18px' height='15.24px' />
					)}
				</div>
			</div>
			{(nfts || []).length ? (
				<div className='absolute bottom-2 z-listing-overlay mx-auto flex'>
					<div className='flex h-[41px] max-w-[166px] flex-1 items-center gap-1 overflow-hidden rounded bg-[rgba(72,74,77,0.3)] px-1 text-xs font-bold backdrop-blur-[24px]'>
						{(nfts || []).slice(0, previewItemsLimit).map(nft => (
							<div
								key={`${nft.collectionAddress}_${nft.tokenId}`}
								className='flex aspect-square h-[31px] items-center justify-center overflow-hidden rounded'
							>
								{nft?.imageUrl?.every(img => img === '') ? (
									<ImagePlaceholder width='18px' height='18px' />
								) : (
									<Img
										src={nft?.imageUrl ?? []}
										className='z-listing-img max-h-full max-w-full overflow-hidden transition-transform duration-200 hover:scale-[1.02]'
									/>
								)}
							</div>
						))}
						{extraPreviewCount ? `+${extraPreviewCount}` : ''}
					</div>
				</div>
			) : null}
		</div>
	)
}

interface ListingCardTitleProps extends React.HTMLAttributes<HTMLDivElement> {
	children: React.ReactNode
}

/** Listing card NFT name. Forwards a ref so OverflowTip can measure overflow. */
const ListingCardTitle = React.forwardRef<
	HTMLDivElement,
	ListingCardTitleProps
>(function ListingCardTitle({ children, className, ...props }, ref) {
	return (
		<div
			ref={ref}
			className={cn(
				'text-[21px] font-bold leading-[30px] tracking-[-0.02em] text-natural50',
				className,
			)}
			{...props}
		>
			{children}
		</div>
	)
})

interface ListingCardSubtitleProps extends React.HTMLAttributes<HTMLDivElement> {
	children: React.ReactNode
}

/** Listing card collection name. Wraps when the card is too narrow for badges. */
const ListingCardSubtitle = React.forwardRef<
	HTMLDivElement,
	ListingCardSubtitleProps
>(function ListingCardSubtitle({ children, className, ...props }, ref) {
	return (
		<div
			ref={ref}
			className={cn(
				'text-sm font-medium leading-5 tracking-[-0.02em] text-natural300',
				className,
			)}
			{...props}
		>
			{children}
		</div>
	)
})

interface ListingCardVerifiedIconProps {
	verified?: boolean
}

/** Verified collection mark shown beside the listing card subtitle. */
function ListingCardVerifiedIcon({ verified }: ListingCardVerifiedIconProps) {
	if (!verified) {
		return null
	}

	return (
		<div className='ml-1 shrink-0'>
			<VerifiedIcon width='17.27px' height='17.27px' />
		</div>
	)
}

interface ListingCardUnavailableOverlayProps {
	children: React.ReactNode
}

/** Dimmed overlay shown when a trade listing is unavailable. */
export function ListingCardUnavailableOverlay({
	children,
}: ListingCardUnavailableOverlayProps) {
	return (
		<div className='absolute inset-0 z-listing-card flex items-center justify-center bg-[rgba(7,21,29,0.8)] px-16 text-center text-base font-medium leading-6 text-gray600 backdrop-blur-[5px]'>
			{children}
		</div>
	)
}

interface ListingAttributeCardProps {
	children: React.ReactNode
}

/** Attribute panel used on loan and raffle listing cards. */
export function ListingAttributeCard({ children }: ListingAttributeCardProps) {
	return (
		<div className='flex w-full items-start rounded-lg border border-transparent bg-dark400 px-3 py-2'>
			{children}
		</div>
	)
}

interface ListingAttributeNameProps {
	isSmall?: boolean
	alignEnd?: boolean
	children: React.ReactNode
}

/** Label above a loan or raffle listing attribute value. */
export function ListingAttributeName({
	isSmall,
	alignEnd,
	children,
}: ListingAttributeNameProps) {
	return (
		<p
			className={cn(
				'm-0 mb-1 flex text-left font-semibold leading-[17px] tracking-[-0.02em] text-gray600',
				isSmall ? 'text-xs' : 'text-sm',
				alignEnd && 'self-end',
			)}
		>
			{children}
		</p>
	)
}

interface ListingAttributeValueProps {
	isSmall?: boolean
	children: React.ReactNode
}

/** Value row for a loan or raffle listing attribute. */
export function ListingAttributeValue({
	isSmall,
	children,
}: ListingAttributeValueProps) {
	return (
		<p
			className={cn(
				'm-0 flex items-center overflow-hidden text-left font-semibold leading-[19px] text-gray1000',
				isSmall ? 'text-sm' : 'text-base',
			)}
		>
			{children}
		</p>
	)
}

interface ListingCardNameRowProps {
	name?: string
	trailing?: React.ReactNode
}

/** Title row for a listing card, with optional trailing status icons. */
export function ListingCardNameRow({
	name,
	trailing,
}: ListingCardNameRowProps) {
	return (
		<div className='flex min-w-0'>
			<div className='flex min-w-0 flex-1'>
				<OverflowTip>
					<ListingCardTitle>{name}</ListingCardTitle>
				</OverflowTip>
			</div>
			{trailing}
		</div>
	)
}

interface ListingCardMetaRowProps {
	collectionName?: string
	verified?: boolean
	children: React.ReactNode
}

/** Collection name, verified mark, and trailing badges for a listing card. */
export function ListingCardMetaRow({
	collectionName,
	verified,
	children,
}: ListingCardMetaRowProps) {
	return (
		<div className='flex flex-col gap-1'>
			<div className='flex min-h-10 items-start'>
				<ListingCardSubtitle className='line-clamp-2 min-w-0 whitespace-normal break-words'>
					{collectionName}
				</ListingCardSubtitle>
				<ListingCardVerifiedIcon verified={verified} />
			</div>
			<div className='flex min-h-[18px] items-center gap-1'>{children}</div>
		</div>
	)
}

interface ListingCardInfoProps extends React.HTMLAttributes<HTMLDivElement> {
	children: React.ReactNode
}

/** Fixed-height title and metadata block so listing cards stay the same size. */
export function ListingCardInfo({
	children,
	className,
	...props
}: ListingCardInfoProps) {
	return (
		<div className={cn('mt-2 flex min-h-[92px] flex-col', className)} {...props}>
			{children}
		</div>
	)
}
