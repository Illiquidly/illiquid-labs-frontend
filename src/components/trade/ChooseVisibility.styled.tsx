import { HTMLAttributes } from 'react'
import { cn } from 'utils/cn'

export {
	CompactContentCard as ContentCard,
	ContentCardSubtitle,
	ContentCardTitle,
	ContentCardWrapper,
	FormWrapper,
	Label,
	StackedRadioWrapper as RadioWrapper,
} from 'components/create-listing'

/** Mobile subtitle under a visibility radio option. */
export const RadioWrapperSubtitle = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"block sm:hidden text-gray700 text-[13px] leading-5 font-['Heebo']",
			className,
		)}
		{...props}
	/>
)

/** Visibility explanation banner. */
export const MessageBox = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"text-center font-['Heebo'] font-medium text-base leading-6 rounded-lg px-10 py-3 md:px-3 md:py-6 text-gray800 bg-dark100 sm:bg-dark400",
			className,
		)}
		{...props}
	/>
)

/** Unused visibility card kept for compatibility. */
export const CardItem = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex flex-1 flex-col items-center justify-center rounded-lg border-2 border-solid border-secondary400 cursor-pointer relative transition-[background-color] duration-200 ease-in hover:bg-primary600 py-11.5 bg-dark100',
			className,
		)}
		{...props}
	/>
)

/** Unused visibility card label kept for compatibility. */
export const CardItemText = ({
	className,
	...props
}: HTMLAttributes<HTMLHeadingElement>) => (
	<h4
		className={cn(
			"font-['Heebo'] text-base leading-6 font-medium text-center pt-1 px-3 text-natural50",
			className,
		)}
		{...props}
	/>
)

/** Unused visibility card input kept for compatibility. */
export const CardItemInput = ({
	className,
	...props
}: HTMLAttributes<HTMLInputElement>) => (
	<input
		className={cn('opacity-0 absolute inset-0 cursor-pointer', className)}
		{...props}
	/>
)
