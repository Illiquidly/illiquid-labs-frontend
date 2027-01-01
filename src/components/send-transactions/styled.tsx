import { HTMLAttributes } from 'react'
import { cn } from 'utils/cn'
import {
	Image,
	NameLabel,
	NameServiceImage,
	NameServiceImagePlaceholder,
	PreviewImage,
	PreviewImageContainer,
	PreviewNFTsSection,
} from 'components/listing-details'

export {
	Image,
	NameLabel,
	NameServiceImage,
	NameServiceImagePlaceholder,
	PreviewImage,
	PreviewImageContainer,
	PreviewNFTsSection,
}

/** Send transactions page title. */
export const Title = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"font-['Inter'] not-italic font-semibold text-2xl leading-7 tracking-[-0.02em] text-gray1000",
			className
		)}
		{...props}
	/>
)

/** Tabs row on send transactions. */
export const TabsSection = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn('flex mb-3 md:max-w-[356px]', className)}
		{...props}
	/>
)

/** Card promoting a send flow. */
export const SendingCard = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex flex-1 flex-col bg-dark200 border border-solid border-dark500 shadow-small rounded-[12px] items-center justify-center text-center min-h-[412px] px-3 sm:px-6 md:px-16',
			className
		)}
		{...props}
	/>
)

/** Send card description. */
export const CardSubtitle = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"font-['Inter'] not-italic font-normal text-sm leading-5 text-gray700",
			className
		)}
		{...props}
	/>
)
