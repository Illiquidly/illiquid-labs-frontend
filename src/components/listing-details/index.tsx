import { ButtonHTMLAttributes, ComponentProps, HTMLAttributes } from 'react'
import { FallbackImage as Img } from 'components/ui/fallback-image'
import TradeIcon from 'assets/icons/mixed/components/TradeIcon'
import { Button, ButtonTypeVariants } from 'components/ui'
import {
	StyledAttributeCard,
	StyledAttributeName,
	StyledAttributeValue,
} from 'components/ui'
import { cn } from 'utils/cn'

/** Vertical padding row used on listing detail pages. */
export const Row = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div className={cn('flex py-2', className)} {...props} />
)

/** Compact secondary icon button. */
export const IconButton = ({
	className,
	children,
	...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: ButtonTypeVariants
	fullWidth?: boolean
}) => (
	<Button
		className={cn('min-w-[44px] h-10 p-[13px]', className)}
		variant='secondary'
		{...props}
	>
		{children}
	</Button>
)

/** Listing detail title. */
export const Title = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'not-italic font-bold tracking-[-0.02em] text-natural50 text-[30px] leading-9 sm:text-[50px] sm:leading-[66.7px]',
			className
		)}
		{...props}
	/>
)

/** Listing detail subtitle. */
export const Subtitle = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'not-italic font-medium tracking-[-0.02em] text-natural300 text-sm leading-[30px] sm:leading-[14px] md:leading-7',
			className
		)}
		{...props}
	/>
)

/** Token amount chip. */
export const TokenChip = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"flex flex-row justify-between items-center text-center py-1 pr-1.5 pl-1 gap-2 min-w-[54px] h-8 bg-dark500 rounded-md font-['Heebo'] not-italic font-medium text-sm",
			className
		)}
		{...props}
	/>
)

/** Square listing image frame. */
export const ImageSection = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex items-center justify-center relative overflow-hidden rounded-[12px] aspect-square bg-dark400',
			className
		)}
		{...props}
	/>
)

/** Name and collection block under a listing image. */
export const DescriptionSection = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn('flex flex-col mt-3 h-[62px]', className)}
		{...props}
	/>
)

/** Looking-for block under a listing image. */
export const LookingForSection = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn('flex flex-col mt-3 h-[88.6px]', className)}
		{...props}
	/>
)

/** Uppercase looking-for label. */
export const LookingForTitle = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"font-['Inter'] not-italic font-semibold text-xs leading-[30px] text-left tracking-[-0.02em] uppercase text-natural300",
			className
		)}
		{...props}
	/>
)

/** Like button overlay on a listing image. */
export const RightTopImageArea = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'z-listing-overlay absolute -right-1.5 -top-1.5 p-[22px] hover:cursor-pointer',
			className
		)}
		{...props}
	/>
)

/** Circular like icon background. */
export const LikeIconContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex w-[30px] h-[30px] items-center justify-center bg-black/30 backdrop-blur-[24px] rounded',
			className
		)}
		{...props}
	/>
)

/** Bottom overlay on a listing image. */
export const BottomImageArea = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'z-listing-overlay absolute bottom-2 mx-auto flex',
			className
		)}
		{...props}
	/>
)

/** Compact NFT preview strip. */
export const PreviewNFTsSection = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex-1 flex h-[41px] items-center px-1 overflow-hidden gap-1 w-[166px] not-italic font-bold text-xs',
			className
		)}
		{...props}
	/>
)

/** Listing NFT image. */
export const Image = ({
	className,
	...props
}: ComponentProps<typeof Img>) => (
	<Img
		className={cn(
			'max-w-full max-h-full overflow-hidden z-listing-img absolute',
			className
		)}
		{...props}
	/>
)

/** Preview image that sits in normal flow. */
export const PreviewImage = ({
	className,
	...props
}: ComponentProps<typeof Img>) => (
	<Image className={cn('static', className)} {...props} />
)

/** Small square preview frame. */
export const PreviewImageContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'aspect-square h-[31px] overflow-hidden rounded flex items-center justify-center',
			className
		)}
		{...props}
	/>
)

/** Unavailable listing overlay. */
export const ListingOverlay = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'z-listing-card bg-[rgba(7,21,29,0.8)] backdrop-blur-[5px] absolute inset-0 px-16 flex justify-center items-center font-medium text-base leading-6 text-center text-gray600',
			className
		)}
		{...props}
	/>
)

/** Neutral listing chip. */
export const Chip = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex items-center justify-center bg-dark400 rounded-md h-6 py-1 px-[12.8px] not-italic font-semibold text-base leading-6 text-center tracking-[-0.02em] text-gray600',
			className
		)}
		{...props}
	/>
)

/** Status icon badge. */
export const StatusIconContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex items-center justify-center w-[29px] h-8 text-gray1000 bg-dark400 rounded-lg backdrop-blur-[24px]',
			className
		)}
		{...props}
	/>
)

/** Horizontal divider. */
export const HorizontalDividerLine = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div className={cn('flex-1 h-px bg-dark500', className)} {...props} />
)

/** Vertical divider. */
export const VerticalDividerLine = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div className={cn('flex-1 w-px bg-dark500', className)} {...props} />
)

/** Horizontal trade/loan separator with icon. */
export const HorizontalTradeLine = () => (
	<div className='flex mt-2.5 gap-0.5 mb-2.5 items-center'>
		<HorizontalDividerLine />
		<div className='flex w-5 h-5 bg-primary100 border-2 border-solid border-dark400 rounded-md items-center justify-center rotate-90'>
			<TradeIcon color='#012539' width='12px' height='12px' />
		</div>
		<HorizontalDividerLine />
	</div>
)

/** Vertical trade/loan separator with icon. */
export const VerticalTradeLine = () => (
	<div className='flex h-full flex-col ml-2.5 gap-0.5 mr-2.5 justify-center items-center'>
		<VerticalDividerLine />
		<div className='flex w-5 h-5 bg-primary100 border-2 border-solid border-dark400 rounded-md items-center justify-center'>
			<TradeIcon color='#012539' width='12px' height='12px' />
		</div>
		<VerticalDividerLine />
	</div>
)

/** Counter offers table heading. */
export const CounterOffersTableTitle = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'not-italic font-semibold text-base leading-6 text-left text-gray1000',
			className
		)}
		{...props}
	/>
)

/** Owner display name. */
export const OwnerName = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"font-['Inter'] not-italic font-semibold text-sm leading-4 text-center tracking-[-0.02em] text-gray1000",
			className
		)}
		{...props}
	/>
)

/** Owner avatar image. */
export const OwnerAvatarImg = ({
	className,
	...props
}: ComponentProps<typeof Img>) => (
	<Img className={cn('w-full h-full', className)} {...props} />
)

/** Name-service avatar placeholder. */
export const NameServiceImagePlaceholder = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex flex-col justify-center items-center p-0 w-[52px] h-[52px] bg-dark100 rounded-lg overflow-hidden',
			className
		)}
		{...props}
	/>
)

/** Name-service avatar image. */
export const NameServiceImage = ({
	className,
	...props
}: ComponentProps<typeof Img>) => (
	<Img className={cn('min-w-full min-h-full', className)} {...props} />
)

/** Table name label. */
export const NameLabel = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"font-['Inter'] not-italic font-bold text-sm leading-5 text-gray1000",
			className
		)}
		{...props}
	/>
)

/** Attributes grid used on loan and raffle details. */
export const AttributesCard = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex-1 bg-dark300 p-2.5 rounded-lg grid grid-cols-1 sm:grid-cols-3 gap-2',
			className
		)}
		{...props}
	/>
)

/** Single attribute tile. */
export const AttributeCard = ({
	className,
	...props
}: ComponentProps<typeof StyledAttributeCard>) => (
	<StyledAttributeCard
		className={cn('!items-start w-full', className)}
		{...props}
	/>
)

/** Attribute name override. */
export const AttributeName = ({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) => (
	<StyledAttributeName
		className={cn(
			'!font-semibold !text-sm !leading-[17px] !text-gray600 !normal-case',
			className
		)}
		{...props}
	/>
)

/** Attribute value override. */
export const AttributeValue = ({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) => (
	<StyledAttributeValue
		className={cn(
			'!items-center overflow-hidden !font-semibold !text-base !leading-[19px]',
			className
		)}
		{...props}
	/>
)

/** Participants or offers table heading. */
export const ParticipantsTitle = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'not-italic font-semibold text-base leading-6 text-left text-gray1000',
			className
		)}
		{...props}
	/>
)

/** Loan attribute name without extra overrides. */
export const LoanAttributeName = ({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) => (
	<StyledAttributeName
		className={cn(
			'!font-semibold !text-sm !leading-[17px] !text-gray600 !normal-case',
			className
		)}
		{...props}
	/>
)
