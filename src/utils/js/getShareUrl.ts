/** Opens the composer on X with a text and a link already filled in. */
export const getShareUrl = (text: string, url: string) =>
	`https://x.com/intent/tweet?${new URLSearchParams({ url, text })}`
