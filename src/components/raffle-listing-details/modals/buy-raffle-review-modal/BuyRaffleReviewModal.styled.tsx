import { HTMLAttributes } from 'react'
import { cn } from 'utils/cn'

export {
	ModalBodySpaced as ModalBody,
	ModalContainer,
	ModalContent,
	ModalHeader,
	Subtitle,
	Title,
} from 'components/listing-modals'

/** Review summary card. */
export const Card = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex w-full bg-dark300 shadow-small rounded-lg p-2.5',
			className,
		)}
		{...props}
	/>
)

/** Review description row. */
export const DescriptionCard = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<Card className={cn('px-5 justify-between', className)} {...props} />
)

/** Review description label. */
export const DescriptionCardLabel = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"font-['Inter'] not-italic font-medium text-base leading-6 text-gray600",
			className,
		)}
		{...props}
	/>
)

/** Review description value. */
export const DescriptionCardContent = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<DescriptionCardLabel
		className={cn('font-semibold text-gray1000', className)}
		{...props}
	/>
)
