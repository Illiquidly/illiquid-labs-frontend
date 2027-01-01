export type SearchParams = Promise<
	Record<string, string | string[] | undefined>
>

/** Single value of a URL parameter, or an empty string when it is missing. */
export const getSearchParam = async (
	searchParams: SearchParams,
	name: string,
) => {
	const value = (await searchParams)[name]

	return (Array.isArray(value) ? value[0] : value) ?? ''
}
