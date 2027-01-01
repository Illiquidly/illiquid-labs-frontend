/** Resolves a promise into an `[error, data]` tuple. */
export async function asyncAction<T>(
	promise: Promise<T>,
): Promise<[unknown?, T?]> {
	try {
		const data = await promise
		return [null, data]
	} catch (error) {
		return [error]
	}
}
