import React from 'react'
import { FallbackImage as Img } from 'components/ui/fallback-image'
import { cn } from 'utils/cn'

type DivProps = React.HTMLAttributes<HTMLDivElement>

/** Shared offer-card title used by trade, loan, and raffle dashboard cards. */
export const OfferCardTitle = React.forwardRef<HTMLDivElement, DivProps>(
	({ className, ...props }, ref) => (
		<div
			ref={ref}
			className={cn(
				'text-[21px] font-bold leading-[30px] tracking-[-0.02em] text-natural50 sm:text-[36px] sm:leading-[44px]',
				className
			)}
			{...props}
		/>
	)
)
OfferCardTitle.displayName = 'OfferCardTitle'

/** Shared offer-card subtitle used by trade, loan, and raffle dashboard cards. */
export const OfferCardSubtitle = React.forwardRef<HTMLDivElement, DivProps>(
	({ className, ...props }, ref) => (
		<div
			ref={ref}
			className={cn(
				'font-medium tracking-[-0.02em] text-natural300',
				className
			)}
			{...props}
		/>
	)
)
OfferCardSubtitle.displayName = 'OfferCardSubtitle'

/** Square image well for the primary NFT on a dashboard offer card. */
export const OfferCardImageSection = ({ className, ...props }: DivProps) => (
	<div
		className={cn(
			'relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-tl-lg rounded-tr-lg rounded-br-lg rounded-bl-lg bg-neutral900 sm:w-[280px] sm:rounded-tr-none sm:rounded-br-none sm:rounded-bl-none',
			className
		)}
		{...props}
	/>
)

/** Title and collection row under the offer-card image. */
export const OfferCardDescriptionSection = ({
	className,
	...props
}: DivProps) => (
	<div
		className={cn('mt-3 flex h-[62px] flex-col sm:h-auto', className)}
		{...props}
	/>
)

/** Outer chrome shared by trade, loan, and raffle dashboard offer cards. */
export const OfferCardContainer = ({ className, ...props }: DivProps) => (
	<div
		className={cn(
			'relative flex w-full flex-col overflow-hidden rounded-t-[10px] border-[1.34px] border-solid border-dark500 bg-secondary500 p-0 shadow-[0px_1px_3px_rgba(16,24,40,0.1),0px_1px_2px_rgba(16,24,40,0.06)] hover:cursor-pointer sm:flex-row sm:border-transparent',
			className
		)}
		{...props}
	/>
)

/** Positions the stacked NFT previews at the bottom of the card image. */
export const OfferCardBottomImageArea = ({ className, ...props }: DivProps) => (
	<div
		className={cn(
			'absolute bottom-2 z-listing-overlay mx-auto flex',
			className
		)}
		{...props}
	/>
)

/** Frosted strip that holds the extra NFT preview thumbnails. */
export const OfferCardPreviewNFTsSection = ({
	className,
	...props
}: DivProps) => (
	<div
		className={cn(
			'flex h-[41px] max-w-[166px] flex-1 items-center gap-1 overflow-hidden rounded bg-[rgba(72,74,77,0.3)] px-1 text-xs font-bold backdrop-blur-[24px]',
			className
		)}
		{...props}
	/>
)

type OfferCardImageProps = React.ComponentProps<typeof Img>

const offerCardImageClassName =
	'z-listing-img max-h-full max-w-full overflow-hidden transition-transform duration-200 hover:scale-[1.02]'

/** Primary NFT image on a dashboard offer card. */
export const OfferCardImage = ({ className, ...props }: OfferCardImageProps) => (
	<Img
		className={cn('absolute', offerCardImageClassName, className)}
		{...props}
	/>
)

/** Thumbnail image used in the extra-NFT preview strip. */
export const OfferCardPreviewImage = ({
	className,
	...props
}: OfferCardImageProps) => (
	<Img className={cn(offerCardImageClassName, className)} {...props} />
)

/** Square frame around a preview thumbnail. */
export const OfferCardPreviewImageContainer = ({
	className,
	...props
}: DivProps) => (
	<div
		className={cn(
			'flex aspect-square h-[31px] items-center justify-center overflow-hidden rounded',
			className
		)}
		{...props}
	/>
)

/** Attribute block used on loan and raffle dashboard offer cards. */
export const OfferCardAttributeCard = ({ className, ...props }: DivProps) => (
	<div
		className={cn(
			'flex w-full flex-col items-start gap-1 rounded-lg border border-transparent bg-dark400 px-3 py-2',
			className
		)}
		{...props}
	/>
)

interface OfferCardAttributeTextProps
	extends React.HTMLAttributes<HTMLParagraphElement> {
	isSmall?: boolean
}

/** Label above a loan or raffle attribute value. */
export const OfferCardAttributeName = React.forwardRef<
	HTMLParagraphElement,
	OfferCardAttributeTextProps
>(({ className, isSmall, ...props }, ref) => (
	<p
		ref={ref}
		className={cn(
			'm-0 mb-[3px] flex items-start text-left font-semibold leading-[17px] tracking-[-0.02em] text-gray600',
			isSmall ? 'text-xs' : 'text-sm',
			className
		)}
		{...props}
	/>
))
OfferCardAttributeName.displayName = 'OfferCardAttributeName'

/** Value row for a loan or raffle attribute. */
export const OfferCardAttributeValue = React.forwardRef<
	HTMLParagraphElement,
	OfferCardAttributeTextProps
>(({ className, isSmall, ...props }, ref) => (
	<p
		ref={ref}
		className={cn(
			'm-0 flex items-center overflow-hidden text-left font-semibold leading-[19px] text-gray1000',
			isSmall ? 'text-sm' : 'text-base',
			className
		)}
		{...props}
	/>
))
OfferCardAttributeValue.displayName = 'OfferCardAttributeValue'
