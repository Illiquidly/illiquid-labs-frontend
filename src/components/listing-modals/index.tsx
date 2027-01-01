import {
	ButtonHTMLAttributes,
	ComponentProps,
	HTMLAttributes,
	LabelHTMLAttributes,
} from 'react'
import { FallbackImage as Img } from 'components/ui/fallback-image'
import { RadioCardText } from 'components/ui/radio/RadioCardInput'
import { cn } from 'utils/cn'

/** Circular close control used in listing modals. */
export const ModalCloseButton = ({
	className,
	children,
	...props
}: ButtonHTMLAttributes<HTMLButtonElement>) => (
	<button
		type='button'
		className={cn(
			'inline-flex items-center justify-center size-8 rounded-[32px] bg-dark500 border-0 p-0 cursor-pointer text-inherit',
			className
		)}
		{...props}
	>
		{children}
	</button>
)

/** Dimmed modal backdrop. */
export const ModalContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex w-full min-h-full rounded-[12px] bg-black/70',
			className
		)}
		{...props}
	/>
)

/** Modal panel. */
export const ModalContent = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex flex-col rounded-[12px] border border-solid border-transparent relative overflow-hidden mt-20 bg-dark400',
			className
		)}
		{...props}
	/>
)

/** Modal header bar. */
export const ModalHeader = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex justify-between items-center text-base leading-5 h-[59px] border-b border-solid border-dark500 px-3 bg-dark200 font-semibold',
			className
		)}
		{...props}
	/>
)

/** Modal body. */
export const ModalBody = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex-1 flex flex-col py-6 px-3 overflow-auto',
			className
		)}
		{...props}
	/>
)

/** Modal body with stacked sections. */
export const ModalBodySpaced = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<ModalBody className={cn('gap-6', className)} {...props} />
)

/** Modal field label. */
export const Label = ({
	className,
	...props
}: LabelHTMLAttributes<HTMLLabelElement>) => (
	<label
		className={cn('text-base leading-5 m-0 mb-1.5', className)}
		{...props}
	/>
)

/** Modal helper text. */
export const Text = ({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) => (
	<p
		className={cn('text-sm leading-5 m-0 text-gray700', className)}
		{...props}
	/>
)

/** Modal action row. */
export const ModalActions = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex justify-between gap-3 mt-6 h-10',
			className
		)}
		{...props}
	/>
)

/** Modal section title. */
export const Title = ({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) => (
	<p
		className={cn(
			'font-semibold text-base leading-5 m-0 mb-1',
			className
		)}
		{...props}
	/>
)

/** Modal section subtitle. */
export const Subtitle = ({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) => (
	<p
		className={cn(
			"font-['Heebo'] not-italic font-normal text-sm leading-5 m-0 text-gray700",
			className
		)}
		{...props}
	/>
)

/** Radio label with a smaller font. */
export const RadioText = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<RadioCardText className={cn('!text-sm', className)} {...props} />
)

/** Offer/counter section title. */
export const OfferTitle = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"font-['Inter'] not-italic font-semibold text-base leading-5 mb-1 text-gray1000",
			className
		)}
		{...props}
	/>
)

/** Offer/counter section subtitle. */
export const OfferSubtitle = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"font-['Heebo'] not-italic font-normal text-sm leading-5 text-gray700",
			className
		)}
		{...props}
	/>
)

/** NFT thumbnail grid. */
export const Grid = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'grid p-2 mt-2 grid-cols-[repeat(auto-fit,minmax(65px,1fr))] auto-rows-max bg-dark100 rounded-lg gap-2',
			className
		)}
		{...props}
	/>
)

/** Coin amount card. */
export const CoinCard = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"flex flex-row items-center py-1 pr-1.5 pl-1 gap-2 w-full bg-dark500 rounded-md font-['Heebo'] not-italic font-medium text-sm",
			className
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
			className
		)}
		{...props}
	/>
)

/** NFT image with hover scale. */
export const Image = ({
	className,
	...props
}: ComponentProps<typeof Img>) => (
	<Img
		className={cn(
			'max-w-full max-h-full overflow-hidden z-listing-img absolute transition-transform duration-200 hover:scale-[1.02]',
			className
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
