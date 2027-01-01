import * as yup from 'yup'

import { isValidTerraAddress } from 'modules/blockchain/isValidTerraAddress'

export const SendSelectNFTStepSchema = yup.object().shape({
	selectedNFTs: yup
		.array()
		.of(yup.object())
		.test(
			'isSelectedNFTValid',
			'Invalid data.',
			value => (value ?? [])?.length > 0,
		),
})

export const SendMultiSendRecipientSchema = yup.object().shape({
	recipient: yup
		.string()
		.test('valid-wallet-address', 'Wallet address is not valid', value =>
			value ? isValidTerraAddress(value) : false,
		),
})

export const SendAirdropDetailsSchema = yup.object().shape({
	selectedNFTs: yup
		.array()
		.of(yup.object({ recipient: yup.string() }))
		.test('hasRecipientDefined', 'Invalid data.', value =>
			(value ?? []).every(x => isValidTerraAddress(x.recipient ?? '')),
		),
})
