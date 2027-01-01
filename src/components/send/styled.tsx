import { HTMLAttributes } from 'react'
import { cn } from 'utils/cn'
import {
	Image,
	PreviewImage,
	PreviewNFTsSection,
} from 'components/listing-details'

export {
	BodyContainer,
	Container,
	CreateListingBackgroundBlobContainer as SendBackgroundBlobContainer,
	CreateListingBackgroundLogoContainer as SendBackgroundLogoContainer,
	HeaderContainer,
	HeaderSubtitleContainer,
	HeaderTitle,
	HeaderTitleContainer,
	MobileStepsWrapper,
	StepsWrapper,
} from 'components/create-listing'

export { Image, PreviewImage, PreviewNFTsSection }

/** Larger preview frame used on send details. */
export const PreviewImageContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'aspect-square h-[90px] overflow-hidden rounded-lg flex items-center justify-center bg-neutral900',
			className,
		)}
		{...props}
	/>
)

/** NFT column label on send details. */
export const NFTDetailsLabel = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"font-['Inter'] not-italic font-semibold text-sm leading-[17px]",
			className,
		)}
		{...props}
	/>
)
