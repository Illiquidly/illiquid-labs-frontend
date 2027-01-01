import { SEND_TYPE } from 'modules/transfers/sendTypes'
import { AirdropNFT, SendFormValues } from './types'

/** NFTs to send with the wallet that receives each. A multisend has one recipient for all of them. */
export const getTransfers = (
	sendType: SEND_TYPE,
	{ selectedNFTs, recipient }: SendFormValues,
): AirdropNFT[] =>
	sendType === SEND_TYPE.MULTISEND
		? selectedNFTs.map(nft => ({ ...nft, recipient }))
		: selectedNFTs
