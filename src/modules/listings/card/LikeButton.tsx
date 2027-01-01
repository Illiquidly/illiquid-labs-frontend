import { MouseEvent } from 'react'

import { HeartFilledIcon } from 'assets/icons/mixed/HeartFilledIcon'
import { HeartIcon } from 'assets/icons/mixed/HeartIcon'
import { useFavorites } from 'modules/favorites/useFavorites'
import { Listing } from 'modules/listings/details/listing'

interface Props {
	listing: Listing
}

/** Heart in the corner of a listing image. Works inside links without following them. */
export const LikeButton = ({ listing }: Props) => {
	const { isFavorite, toggleFavorite } = useFavorites(listing.type)
	const isLiked = isFavorite(listing.id)
	const Icon = isLiked ? HeartFilledIcon : HeartIcon

	const handleClick = (event: MouseEvent) => {
		event.preventDefault()
		toggleFavorite(listing)
	}

	return (
		<button
			type='button'
			aria-label={isLiked ? 'Remove from favorites' : 'Add to favorites'}
			aria-pressed={isLiked}
			className='absolute -right-1.5 -top-1.5 z-listing-overlay p-5.5'
			onClick={handleClick}
		>
			<div className='flex h-[30px] w-[30px] items-center justify-center rounded bg-black/30 backdrop-blur-[24px]'>
				<Icon width='18px' height='15.24px' />
			</div>
		</button>
	)
}
