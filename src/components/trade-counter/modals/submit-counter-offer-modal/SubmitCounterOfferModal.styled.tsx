import { HTMLAttributes } from 'react'
import { cn } from 'utils/cn'

export {
	CoinCard,
	Grid,
	Image,
	ModalBodySpaced,
	ModalBodySpaced as ModalBody,
	ModalContainer,
	ModalContent,
	ModalHeader,
	PreviewImage,
	PreviewImageContainer,
} from 'components/listing-modals'

/** Counter offer modal title. */
export const Title = ({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) => (
	<p
		className={cn(
			"font-['Inter'] not-italic font-semibold text-base leading-5 m-0 mb-1 text-gray1000",
			className,
		)}
		{...props}
	/>
)

/** Counter offer modal subtitle. */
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
