import { ChainId } from 'types/common'

// Terra nodes. The ones that Terra's list of chains names are down
export const LCD_URLS: Record<ChainId, string> = {
	'pisco-1':
		process.env.NEXT_PUBLIC_TESTNET_LCD_URL ||
		'https://terra-testnet-api.polkachu.com',
	'phoenix-1':
		process.env.NEXT_PUBLIC_MAINNET_LCD_URL ||
		'https://terra-rest.publicnode.com',
}

export const CHAIN_DENOMS: Record<ChainId, string> = {
	'pisco-1': 'uluna',
	'phoenix-1': 'uluna',
}

export const CHAIN_CURRENCIES: Record<ChainId, string> = {
	'pisco-1': 'luna',
	'phoenix-1': 'luna',
}

/** Token that new listings and offers are priced in. */
export const DEFAULT_TOKEN_NAME = 'Luna'

/** Override to point the app and its server rendering at another backend. */
export const API_URL =
	process.env.NEXT_PUBLIC_API_URL || 'https://api.illiquidlabs.io/'

/** Where people can look up a transaction. */
export const TERRA_FINDER_URL = 'https://finder.terra.money'

/** Chain configs published by Station, the same source the wallet kit reads. */
export const STATION_ASSETS_URL = 'https://station-assets.terra.dev/'

export const DRAND_URL =
	'https://api.drand.sh/8990e7a9aaed2ffed73dbd7092123d6f289930540d7651336225dc172e51b2ce'

export const BLOCKS_PER_DAY = 14500 // around 1 block every 6 seconds
