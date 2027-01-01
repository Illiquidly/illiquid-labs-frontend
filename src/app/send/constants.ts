import { AIRDROP_TYPE } from 'modules/transfers/sendTypes'

/** Label of the button that confirms the selection in the NFT picker. */
export const SELECT_LABEL = 'Add NFTs to Send'

export const SELECT_QUESTION = 'Which NFTs are you looking to send'

/** Texts of a recipient step that doesn't ask for a wallet per NFT. */
export const SEND_DETAILS_COPY = {
	title: 'These items will be included in the send.',
	subtitle: 'Define the details of your send',
}

export const AIRDROP_INTRO_SUBTITLE =
	'You can upload a CSV of NFT ID’s and wallet addresses, or you can use our Airdrop Wizard to enter the information here.'

export const SUBTITLE_BY_AIRDROP_TYPE = {
	[AIRDROP_TYPE.CSV]:
		'Simply upload a CSV file with all of the correct information and we’ll take care of the rest. Download the sample file below if you need help knowing how to format the CSV file.',
	[AIRDROP_TYPE.PARTICIPANTS]:
		'We’ll take you through everything in the Wizard. Choose the NFT in your wallet you want to include in the airdrop and then enter the wallet addresses that you want to send the NFT to.',
}
