import * as yup from 'yup'

import { numberField } from 'utils/validation/numberField'

export const TradeCounterValidationSchema = yup.object().shape({
	selectedNFTs: yup
		.array()
		.of(yup.object())
		.test('isSelectedNFTValid', function (value) {
			const { tokenAmount } = this.parent

			if (tokenAmount) {
				return true
			}

			return (value ?? [])?.length > 0
		}),
	tokenAmount: numberField('Token amount must be a number')
		.nullable()
		.positive('Token amount must be a positive number')
		.test(
			'isTokenAmountSpecified',
			'Token amount must be a number',
			function (value) {
				const { selectedNFTs } = this.parent

				return !(!(selectedNFTs ?? []).length && !value)
			},
		),

	tokenName: yup.string(),
})
