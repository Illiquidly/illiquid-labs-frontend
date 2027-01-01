import { HTMLAttributes } from 'react'
import { cn } from 'utils/cn'

export {
	CompactContentCard as ContentCard,
	ContentCardSubtitle,
	ContentCardTitle,
	ContentCardWrapper,
	FormWrapper,
	StackedRadioWrapper as RadioWrapper,
} from 'components/create-listing'

/** Circular upload icon background. */
export const UploadCircle = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex items-center justify-center w-11 h-11 rounded-full bg-white/10',
			className,
		)}
		{...props}
	/>
)

/** Upload prompt label. */
export const UploadLabel = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"flex font-['Inter'] not-italic font-normal text-base leading-6",
			className,
		)}
		{...props}
	/>
)

/** Max file size hint. */
export const UploadMaxSize = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"font-['Inter'] not-italic font-normal text-sm leading-5 text-gray600",
			className,
		)}
		{...props}
	/>
)

/** Dropzone inner layout. */
export const UploadContentArea = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex flex-1 cursor-pointer flex-col justify-center items-center gap-4',
			className,
		)}
		{...props}
	/>
)
