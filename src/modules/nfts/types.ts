interface NFTAttribute {
	displayType?: string
	traitType: string
	value: string
}

export interface NFT {
	collectionAddress: string
	tokenId: string
	collectionName: string
	description: string
	imageUrl: string[]
	name?: string
	attributes?: NFTAttribute[]
	traits?: [string, string][]
}

export interface Collection {
	collectionAddress: string
	collectionName: string
}
