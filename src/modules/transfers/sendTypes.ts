export const SEND_TYPE = {
	/** Any number of NFTs to one wallet. */
	MULTISEND: 'multisend',
	/** Any number of NFTs, each to its own wallet. */
	AIRDROP: 'airdrop',
} as const

export type SEND_TYPE = (typeof SEND_TYPE)[keyof typeof SEND_TYPE]

export const AIRDROP_TYPE = {
	CSV: 'csv',
	PARTICIPANTS: 'participants',
} as const

export type AIRDROP_TYPE = (typeof AIRDROP_TYPE)[keyof typeof AIRDROP_TYPE]
