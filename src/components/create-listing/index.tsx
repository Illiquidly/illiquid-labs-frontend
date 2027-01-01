import {
	ButtonHTMLAttributes,
	HTMLAttributes,
	LabelHTMLAttributes,
} from 'react'
import { cn } from 'utils/cn'

/** Shared card chrome matching the UI Card component. */
export const CARD_BASE =
	'flex flex-1 flex-col bg-dark300 border border-solid border-dark500 shadow-small rounded-lg'

/** Page shell for create-listing flows. */
export const Container = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex flex-col flex-1 w-full max-w-[976px] mx-auto py-3 sm:py-8',
			className
		)}
		{...props}
	/>
)

/** Decorative background layer shown on wide screens. */
export const CreateListingBackground = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn('absolute z-background hidden lg:block', className)}
		{...props}
	/>
)

/** Logo decoration behind the create-listing form. */
export const CreateListingBackgroundLogoContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<CreateListingBackground
		className={cn('top-[100px] left-[-84px]', className)}
		{...props}
	/>
)

/** Blob decoration behind the create-listing form. */
export const CreateListingBackgroundBlobContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<CreateListingBackground
		className={cn('top-0 right-[-72px]', className)}
		{...props}
	/>
)

/** Create-listing page title. */
export const HeaderTitle = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'text-2xl sm:text-[34px] font-bold text-gray1000',
			className
		)}
		{...props}
	/>
)

/** Step counter shown on mobile and tablet. */
export const HeaderSubtitleContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn('ml-auto self-center block md:hidden', className)}
		{...props}
	/>
)

/** Desktop step list. */
export const StepsWrapper = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'hidden md:flex mr-8 max-w-[244px] items-start flex-1',
			className
		)}
		{...props}
	/>
)

/** Mobile and tablet step list. */
export const MobileStepsWrapper = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn('block md:hidden mb-3 sm:mb-8', className)}
		{...props}
	/>
)

/** Header row for create-listing pages. */
export const HeaderContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex mb-4 md:mb-6 h-12 px-[0.5px] sm:px-0',
			className
		)}
		{...props}
	/>
)

/** Title cluster in the create-listing header. */
export const HeaderTitleContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn('flex items-start md:items-center', className)}
		{...props}
	/>
)

/** Body row that holds steps and the active form step. */
export const BodyContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex flex-col md:flex-row px-[0.5px] pb-12',
			className
		)}
		{...props}
	/>
)

/** Selected-NFT header that stacks on small screens. */
export const ListOfSelectedNFTsHeader = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div className={cn('flex flex-col sm:flex-row', className)} {...props} />
)

/** Empty-state card for NFT selection. */
export const SelectNFTsContentCard = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			CARD_BASE,
			'rounded-[12px] items-center px-7 py-8 sm:px-[58px] sm:py-[52px] md:px-7 md:py-8 lg:px-[84px] lg:py-[52px]',
			className
		)}
		{...props}
	/>
)

/** Title used on NFT selection cards. */
export const SelectNFTsContentCardTitle = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'm-0 text-xl font-semibold leading-8 text-center text-natural50 pb-1 sm:pb-0.5',
			className
		)}
		{...props}
	/>
)

/** Count chip next to a selected-NFT title. */
export const ContentCardTitleChip = ({
	className,
	...props
}: HTMLAttributes<HTMLSpanElement>) => (
	<span
		className={cn(
			'ml-1 px-3 py-0.5 bg-[rgba(45,115,255,0.4)] text-natural50 rounded-[42px] text-base leading-6 hidden sm:inline-block',
			className
		)}
		{...props}
	/>
)

/** Subtitle used on NFT selection cards. */
export const SelectNFTsContentCardSubtitle = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'text-sm font-normal leading-5 text-center text-gray700',
			className
		)}
		{...props}
	/>
)

/** Illustration wrapper on the empty NFT selection card. */
export const AssetImageContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div className={cn('mb-[7px]', className)} {...props} />
)

/** Card that lists currently selected NFTs. */
export const ListOfSelectedNFTsCard = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			CARD_BASE,
			'px-3 py-4 sm:px-4 sm:py-6 md:p-6',
			className
		)}
		{...props}
	/>
)

/** Grid of selected NFT cards. */
export const SelectNFTsCardsContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex sm:grid gap-2 pt-6 overflow-x-auto flex-nowrap sm:grid-cols-3',
			className
		)}
		{...props}
	/>
)

/** Flex wrapper around a create-listing step card. */
export const ContentCardWrapper = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div className={cn('flex-1 flex-col', className)} {...props} />
)

/** Standard create-listing step card. */
export const ContentCard = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			CARD_BASE,
			'rounded-[12px] p-4 md:p-6 lg:min-h-[393px]',
			className
		)}
		{...props}
	/>
)

/** Create-listing step card without the wide min-height. */
export const CompactContentCard = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(CARD_BASE, 'rounded-[12px] p-4 md:p-6', className)}
		{...props}
	/>
)

/** Step card title. */
export const ContentCardTitle = ({
	className,
	...props
}: HTMLAttributes<HTMLHeadingElement>) => (
	<h3
		className={cn('text-xl font-semibold leading-8 text-natural50', className)}
		{...props}
	/>
)

/** Step card subtitle. */
export const ContentCardSubtitle = ({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) => (
	<p
		className={cn(
			'pt-0.5 pb-4 text-sm font-normal leading-5 text-gray700',
			className
		)}
		{...props}
	/>
)

/** Vertical form stack. */
export const FormWrapper = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div className={cn('flex flex-col', className)} {...props} />
)

/** Radio option row. */
export const RadioWrapper = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div className={cn('flex gap-2', className)} {...props} />
)

/** Radio option row that stacks on mobile. */
export const StackedRadioWrapper = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex gap-2 flex-col sm:flex-row w-full sm:w-auto',
			className
		)}
		{...props}
	/>
)

/** Form field label. */
export const Label = ({
	className,
	...props
}: LabelHTMLAttributes<HTMLLabelElement>) => (
	<label
		className={cn(
			'text-gray1000 font-semibold text-base leading-5 block pb-1.5',
			className
		)}
		{...props}
	/>
)

/** Horizontally scrolling chip row. */
export const ChipsWrapper = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex mt-2 md:mt-1 gap-1 md:gap-0.5 flex-nowrap md:flex-wrap overflow-x-auto md:overflow-x-visible [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:w-0 [&::-webkit-scrollbar]:h-0',
			className
		)}
		{...props}
	/>
)

/** Underlined edit action. */
export const EditButton = ({
	className,
	...props
}: ButtonHTMLAttributes<HTMLButtonElement>) => (
	<button
		className={cn(
			"font-['Heebo'] font-medium text-sm leading-5 underline text-primary400 pl-3",
			className
		)}
		{...props}
	/>
)

/** Confirm-listing section title with optional count chip. */
export const StepTitle = ({
	className,
	...props
}: HTMLAttributes<HTMLHeadingElement>) => (
	<h3
		className={cn(
			"font-semibold text-base leading-6 m-0 pb-3 text-gray1000 [&_span]:ml-1 [&_span]:px-3 [&_span]:py-0.5 [&_span]:bg-[rgba(45,115,255,0.4)] [&_span]:text-natural50 [&_span]:rounded-[42px]",
			className
		)}
		{...props}
	/>
)

/** Empty confirm-listing copy. */
export const NoContent = ({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) => (
	<p
		className={cn('text-gray500 text-base leading-6 m-0', className)}
		{...props}
	/>
)

/** Confirm-listing NFT grid. */
export const ConfirmNFTCardsContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex sm:grid sm:grid-cols-3 overflow-x-auto flex-nowrap gap-2 pb-6 sm:pb-12',
			className
		)}
		{...props}
	/>
)

/** Success screen heading. */
export const SuccessTitle = ({
	className,
	...props
}: HTMLAttributes<HTMLHeadingElement>) => (
	<h3
		className={cn(
			'font-semibold text-xl leading-8 text-center text-gray1000 pb-2',
			className
		)}
		{...props}
	/>
)

/** Success screen body copy. */
export const SuccessMessage = ({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) => (
	<p
		className={cn(
			'text-sm leading-5 text-center text-gray700 pb-4',
			className
		)}
		{...props}
	/>
)

/** Success screen field label. */
export const SuccessLabel = ({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) => (
	<p
		className={cn(
			'text-gray800 pb-3 m-0 text-base leading-6 font-semibold',
			className
		)}
		{...props}
	/>
)
