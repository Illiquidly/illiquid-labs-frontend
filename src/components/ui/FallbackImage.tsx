import { ComponentProps } from 'react'

import { ImageSource, useFallbackSource } from './useFallbackSource'

interface Props extends Omit<ComponentProps<'img'>, 'src' | 'ref' | 'onError'> {
	src?: ImageSource
	/** Set on images visible without scrolling, so the browser loads them first. */
	isPriority?: boolean
}

/** Image that tries each source URL until one loads. Loads lazily unless `isPriority` is set. */
export const FallbackImage = ({
	src,
	alt = '',
	isPriority = false,
	...imageProps
}: Props) => {
	const { imageRef, source, tryNextSource } = useFallbackSource(src)

	if (!source) {
		return null
	}

	return (
		// NFT images come from arbitrary hosts, which `next/image` can't be configured for.
		// eslint-disable-next-line @next/next/no-img-element
		<img
			loading={isPriority ? 'eager' : 'lazy'}
			fetchPriority={isPriority ? 'high' : undefined}
			decoding='async'
			{...imageProps}
			ref={imageRef}
			alt={alt}
			src={source}
			onError={tryNextSource}
		/>
	)
}
