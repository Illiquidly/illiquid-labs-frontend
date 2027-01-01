import { NetworkName } from 'types/common'

export const profileKeys = {
	list: (networkName: NetworkName, addresses: string[]) =>
		['profiles', networkName, addresses] as const,
}
