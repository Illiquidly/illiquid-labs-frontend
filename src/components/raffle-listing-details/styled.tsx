import { HTMLAttributes } from 'react'
import { cn } from 'utils/cn'
import { AttributeName as SharedAttributeName } from 'components/listing-details'

export {
	AttributeCard,
	AttributeName,
	AttributeValue,
	AttributesCard,
	BottomImageArea,
	Chip,
	DescriptionSection,
	IconButton,
	Image,
	ImageSection,
	LikeIconContainer,
	LookingForSection,
	LookingForTitle,
	NameLabel,
	NameServiceImage,
	NameServiceImagePlaceholder as ImagePlaceholder,
	OwnerAvatarImg,
	OwnerName,
	ParticipantsTitle,
	PreviewImage,
	PreviewImageContainer,
	PreviewNFTsSection,
	RightTopImageArea,
	Row,
	StatusIconContainer,
	Subtitle,
	Title,
	TokenChip,
} from 'components/listing-details'

/** Secondary attribute description under raffle values. */
export const AttributeDescription = ({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) => (
	<SharedAttributeName className={cn('!text-gray800', className)} {...props} />
)
