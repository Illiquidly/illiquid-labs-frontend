import { NetworkName } from 'types/common'

export const notificationKeys = {
	list: (kind: 'trade' | 'loan', networkName: NetworkName, address: string) =>
		['notifications', kind, networkName, address] as const,
}
