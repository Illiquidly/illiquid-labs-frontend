import { InfoResponse } from '@terra-money/wallet-kit'

import { LCD_URLS } from 'constants/core'

/** What the site needs of Terra's list of chains, for when that can't be loaded. */
export const DEFAULT_NETWORKS: InfoResponse = {
	'phoenix-1': {
		chainID: 'phoenix-1',
		lcd: LCD_URLS['phoenix-1'],
		gasAdjustment: 1.75,
		gasPrices: { uluna: 0.015 },
		prefix: 'terra',
	},
}

/** Terra's list of chains, and the wallets, name nodes that are down. */
export function withWorkingNodes(networks: InfoResponse): InfoResponse {
	return Object.fromEntries(
		Object.entries(networks ?? {}).map(([chainId, network]) => [
			chainId,
			{
				...network,
				lcd: LCD_URLS[chainId as keyof typeof LCD_URLS] ?? network.lcd,
			},
		]),
	)
}
