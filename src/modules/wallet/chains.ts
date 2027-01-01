import type { InfoResponse } from '@terra-money/wallet-kit'

import { LCD_URLS, STATION_ASSETS_URL } from 'constants/core'
import { ChainId } from 'types/common'
import { createHttpClient } from 'utils/http/httpClient'

const stationAssetsClient = createHttpClient(STATION_ASSETS_URL)

/** What the site needs of Terra's list of chains, for when that can't be loaded. */
const FALLBACK_NETWORKS: InfoResponse = {
	'phoenix-1': {
		chainID: 'phoenix-1',
		lcd: LCD_URLS['phoenix-1'],
		gasAdjustment: 1.75,
		gasPrices: { uluna: 0.015 },
		prefix: 'terra',
	},
}

/** Mainnet chain configs published by Station, which the wallet kit needs to start. */
export const getDefaultNetworks = () =>
	stationAssetsClient
		.get<{ mainnet: InfoResponse }>('chains.json')
		.then(({ mainnet }) => mainnet)
		.catch(() => FALLBACK_NETWORKS)

/** Terra's list of chains, and the wallets, name nodes that are down. */
export const withWorkingNodes = (networks: InfoResponse): InfoResponse =>
	Object.fromEntries(
		Object.entries(networks ?? {}).map(([chainId, network]) => [
			chainId,
			{ ...network, lcd: LCD_URLS[chainId as ChainId] ?? network.lcd },
		]),
	)
