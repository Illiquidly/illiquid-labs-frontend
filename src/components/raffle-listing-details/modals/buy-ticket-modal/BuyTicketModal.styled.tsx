import { HTMLAttributes } from 'react'
import { cn } from 'utils/cn'
import {
	Label,
	ModalActions,
	ModalBody,
	ModalContainer,
	ModalContent,
	ModalHeader,
	Text,
} from 'components/listing-modals'

export {
	Label,
	ModalActions,
	ModalBody,
	ModalContainer,
	ModalContent,
	ModalHeader,
	Text,
}

/** Buy ticket modal title. */
export const Title = ({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) => (
	<p
		className={cn('font-semibold text-base leading-7 m-0 mb-1', className)}
		{...props}
	/>
)

/** Buy ticket modal subtitle. */
export const Subtitle = ({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) => (
	<p
		className={cn(
			"font-['Heebo'] not-italic font-normal text-sm leading-5 m-0 text-gray700",
			className,
		)}
		{...props}
	/>
)
