import { SEND_TYPE } from 'modules/transfers/sendTypes'

export const ALL_SEND_TYPES = 'all'

export const SEND_TYPE_TABS = [
	{ value: ALL_SEND_TYPES, label: 'All' },
	{ value: SEND_TYPE.MULTISEND, label: 'Multisender' },
	{ value: SEND_TYPE.AIRDROP, label: 'Airdropper' },
]
