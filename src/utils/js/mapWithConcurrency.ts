/**
 * Runs `mapper` over `items` with a fixed number of in-flight promises.
 * Replaces `p-map`, which is ESM-only and fails under the Next.js client bundle.
 */
export async function mapWithConcurrency<T, R>(
	items: Iterable<T>,
	mapper: (item: T, index: number) => Promise<R>,
	concurrency = 5,
): Promise<R[]> {
	const list = Array.from(items)
	const results = new Array<R>(list.length)
	let nextIndex = 0

	const worker = async () => {
		while (nextIndex < list.length) {
			const currentIndex = nextIndex
			nextIndex += 1
			results[currentIndex] = await mapper(list[currentIndex], currentIndex)
		}
	}

	const workerCount = Math.min(concurrency, list.length)
	await Promise.all(Array.from({ length: workerCount }, () => worker()))

	return results
}
