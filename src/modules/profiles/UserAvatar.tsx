import Image from 'next/image'

import avatarImage from 'assets/images/avatar.webp'
import { FallbackImage } from 'components/ui/FallbackImage'
import { fromIPFSImageURLtoImageURL } from 'modules/blockchain/ipfs'

interface Props {
	/** Name-service profile image. Falls back to the default avatar when missing. */
	imageUrl?: string | null
}

/** Profile picture of a wallet owner. Fills its parent, which sets size and radius. */
export const UserAvatar = ({ imageUrl }: Props) => {
	if (imageUrl) {
		return (
			<FallbackImage
				src={fromIPFSImageURLtoImageURL(imageUrl)}
				className='h-full w-full'
			/>
		)
	}

	return (
		<Image
			src={avatarImage}
			width={52}
			height={54}
			alt=''
			unoptimized
			className='h-full w-full object-contain'
		/>
	)
}
