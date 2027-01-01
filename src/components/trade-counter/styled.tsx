import { ComponentProps, HTMLAttributes, LabelHTMLAttributes } from 'react'
import { FallbackImage as Img } from 'components/ui/fallback-image'
import {
	StyledAttributeCard,
	StyledAttributeName,
	StyledAttributeValue,
} from 'components/ui'
import { cn } from 'utils/cn'

/** Attribute tile used on the counter-offer form. */
export const AttributeCard = ({
	className,
	...props
}: ComponentProps<typeof StyledAttributeCard>) => (
	<StyledAttributeCard
		className={cn('!items-start w-full', className)}
		{...props}
	/>
)

/** Attribute name used on the counter-offer form. */
export const AttributeName = ({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) => (
	<StyledAttributeName className={className} {...props} />
)

/** Attribute value used on the counter-offer form. */
export const AttributeValue = ({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) => (
	<StyledAttributeValue
		className={cn('!items-center overflow-hidden', className)}
		{...props}
	/>
)

/** Empty-state panel for selecting NFTs. */
export const SelectNFTsSection = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'w-full flex flex-col justify-center items-center p-4 bg-dark400 border border-solid border-dark500 shadow-small rounded-lg',
			className,
		)}
		{...props}
	/>
)

/** Counter-offer form title. */
export const Title = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"font-['Inter'] not-italic font-semibold text-xl leading-8 text-gray1000",
			className,
		)}
		{...props}
	/>
)

/** Counter-offer form subtitle. */
export const Subtitle = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"font-['Inter'] not-italic font-normal text-sm leading-5 text-gray700",
			className,
		)}
		{...props}
	/>
)

/** Selected NFT thumbnail grid. */
export const Grid = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'grid mt-2 grid-cols-[repeat(auto-fit,minmax(65px,1fr))] auto-rows-max rounded-lg gap-2',
			className,
		)}
		{...props}
	/>
)

/** Square preview frame. */
export const PreviewImageContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'aspect-square overflow-hidden rounded flex items-center justify-center',
			className,
		)}
		{...props}
	/>
)

/** NFT image with hover scale. */
export const Image = ({ className, ...props }: ComponentProps<typeof Img>) => (
	<Img
		className={cn(
			'max-w-full max-h-full overflow-hidden z-listing-img absolute transition-transform duration-200 hover:scale-[1.02]',
			className,
		)}
		{...props}
	/>
)

/** In-flow preview image. */
export const PreviewImage = ({
	className,
	...props
}: ComponentProps<typeof Img>) => (
	<Image className={cn('static rounded-lg', className)} {...props} />
)

/** Form field label. */
export const Label = ({
	className,
	...props
}: LabelHTMLAttributes<HTMLLabelElement>) => (
	<label
		className={cn('text-base leading-5 m-0 mb-1.5', className)}
		{...props}
	/>
)
