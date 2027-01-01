import { ChainId } from 'types'

export const CHAIN_DENOMS: { [key in ChainId]: string } = {
	'pisco-1': 'uluna',
	'phoenix-1': 'uluna',
}

export const CHAIN_CURRENCIES: { [key in ChainId]: string } = {
	'pisco-1': 'luna',
	'phoenix-1': 'luna',
}

export const API_URL = 'https://api.illiquidlabs.io/'

export const DRAND_URL =
	'https://api.drand.sh/8990e7a9aaed2ffed73dbd7092123d6f289930540d7651336225dc172e51b2ce'

export const BLOCKS_PER_DAY = 14500 // around 1 block every 6 seconds
