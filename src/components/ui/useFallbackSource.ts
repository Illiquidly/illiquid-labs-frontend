import { useEffect, useRef, useState } from 'react'

export type ImageSource = string | string[] | null

const toSources = (src?: ImageSource) =>
	(Array.isArray(src) ? src : [src]).filter((source): source is string =>
		Boolean(source),
	)

/** First source that hasn't failed to load, or `undefined` when none is left. */
export const useFallbackSource = (src?: ImageSource) => {
	const sources = toSources(src)
	const sourceKey = sources.join('|')
	const imageRef = useRef<HTMLImageElement>(null)
	const [failed, setFailed] = useState({ sourceKey, count: 0 })

	// Failures only count for the sources they happened on.
	const index = failed.sourceKey === sourceKey ? failed.count : 0

	const tryNextSource = () => setFailed({ sourceKey, count: index + 1 })

	useEffect(() => {
		const image = imageRef.current
		const hasFailedBeforeHydration =
			image?.complete && image.naturalWidth === 0 && image.currentSrc

		// Server-rendered images can fail before React attaches `onError`.
		if (hasFailedBeforeHydration) {
			tryNextSource()
		}
		// Only the initial, server-rendered source can fail this way.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [])

	return { imageRef, source: sources.at(index), tryNextSource }
}
