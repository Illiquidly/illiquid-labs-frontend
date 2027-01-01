// We take multiple urls for fallback. The API has the same list, for the NFTs
const fallbackIPFSUrls = [
	'https://ipfs.filebase.io/ipfs/',
	'https://gateway.pinata.cloud/ipfs/',
	'https://ipfs.orbitor.dev/ipfs/',
	'https://ipfs.io/ipfs/', // Last, as it limits images shown on other sites
]

export function fromIPFSImageURLtoImageURL(originUrl?: string): string[] {
	return fallbackIPFSUrls.map(ipfsUrl =>
		encodeURI((originUrl || '').replace('ipfs://', ipfsUrl)),
	)
}
