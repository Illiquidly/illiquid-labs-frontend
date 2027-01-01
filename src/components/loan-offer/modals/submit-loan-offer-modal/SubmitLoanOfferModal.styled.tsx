import { HTMLAttributes } from 'react'
import { cn } from 'utils/cn'

export {
	Grid,
	Image,
	ModalBodySpaced as ModalBody,
	ModalContainer,
	ModalContent,
	ModalHeader,
	PreviewImage,
	PreviewImageContainer,
	Subtitle,
	Title,
} from 'components/trade-counter/modals/submit-counter-offer-modal/SubmitCounterOfferModal.styled'

/** Loan offer summary card. */
export const OfferCard = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex flex-col py-4 px-3 w-full bg-dark300 rounded-lg',
			className,
		)}
		{...props}
	/>
)

/** Loan offer card label. */
export const OfferCardTitle = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"font-['Inter'] not-italic font-semibold text-base leading-[19px] text-gray600",
			className,
		)}
		{...props}
	/>
)

/** Loan offer card value. */
export const OfferCardSubtitle = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"font-['Inter'] not-italic font-semibold text-sm leading-[17px] text-gray1000",
			className,
		)}
		{...props}
	/>
)
