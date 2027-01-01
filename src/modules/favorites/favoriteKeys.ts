import { NetworkName } from 'types/common'

export const favoriteKeys = {
	list: (listingType: string, networkName: NetworkName, address: string) =>
		['favorites', listingType, networkName, address] as const,
}
