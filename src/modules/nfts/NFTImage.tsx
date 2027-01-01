import { ImagePlaceholder } from 'assets/images/ImagePlaceholder'
import { FallbackImage } from 'components/ui/FallbackImage'

interface Props {
	/** Mirrors of the same image. The backend sends empty strings when the NFT has none. */
	imageUrl?: string[]
	/** Size of the placeholder shown when the NFT has no image. */
	placeholderClassName?: string
	/** Set on images visible without scrolling, so the browser loads them first. */
	isPriority?: boolean
	className?: string
}

/** NFT artwork, or a placeholder when the NFT has no image. */
export const NFTImage = ({
	imageUrl = [],
	placeholderClassName = 'size-[18px]',
	isPriority,
	className,
}: Props) => {
	const hasNoImage = imageUrl.every(url => !url)

	if (hasNoImage) {
		return <ImagePlaceholder className={placeholderClassName} />
	}

	return (
		<FallbackImage src={imageUrl} isPriority={isPriority} className={className} />
	)
}
