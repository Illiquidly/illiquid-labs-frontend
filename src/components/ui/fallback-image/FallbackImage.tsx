import React, { useEffect, useState } from 'react'

export interface FallbackImageProps extends Omit<
	React.ImgHTMLAttributes<HTMLImageElement>,
	'src'
> {
	src?: string | string[] | null
}

const toSources = (src?: string | string[] | null) => {
	if (!src) {
		return []
	}

	return (Array.isArray(src) ? src : [src]).filter(Boolean)
}

/** Image that tries each source URL until one loads. */
export const FallbackImage = ({
	src,
	alt = '',
	onError,
	...props
}: FallbackImageProps) => {
	const sources = toSources(src)
	const sourceKey = sources.join('|')
	const [index, setIndex] = useState(0)

	useEffect(() => {
		setIndex(0)
	}, [sourceKey])

	if (sources.length === 0 || index >= sources.length) {
		return null
	}

	return (
		<img
			{...props}
			alt={alt}
			src={sources[index]}
			onError={event => {
				onError?.(event)
				setIndex(current => current + 1)
			}}
		/>
	)
}

export default FallbackImage
