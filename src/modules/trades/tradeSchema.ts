import * as yup from 'yup'

import { isValidTerraAddress } from 'modules/blockchain/isValidTerraAddress'
import { FilterOption } from 'types/options'
import { numberField } from 'utils/validation/numberField'
import { LOOKING_FOR_TYPE, VISIBILITY_TYPE } from './constants'

export const TradeDetailsStepSchema = yup.object().shape(
	{
		lookingForType: yup
			.mixed<LOOKING_FOR_TYPE>()
			.oneOf(Object.values(LOOKING_FOR_TYPE)),
		collections: yup
			.array()
			.of(yup.object().shape({ value: yup.string(), label: yup.string() }))
			.when(['lookingForType', 'tokenAmount'], {
				is: (lookingForType: LOOKING_FOR_TYPE, tokenAmount: number | null) =>
					lookingForType === LOOKING_FOR_TYPE.SPECIFIC && !tokenAmount,
				then: schema => schema.min(1, 'Token or one collection is required'),
			}),
		tokenAmount: numberField('Token amount must be a number')
			.nullable()
			.when(['lookingForType', 'collections'], {
				is: (lookingForType: LOOKING_FOR_TYPE, collections: FilterOption[]) =>
					lookingForType === LOOKING_FOR_TYPE.SPECIFIC && collections.length <= 0,
				then: schema => schema.positive('Token amount must be a positive number'),
			}),
		tokenName: yup.string(),
		comment: yup.string(),
	},
	[['collections', 'tokenAmount']],
)

export const ChooseVisibilityStepSchema = yup.object().shape({
	visibilityType: yup
		.mixed<VISIBILITY_TYPE>()
		.oneOf(Object.values(VISIBILITY_TYPE)),
	walletAddress: yup.string().when('visibilityType', {
		is: VISIBILITY_TYPE.PRIVATE,
		then: schema =>
			schema.test('valid-wallet-address', 'Wallet address is not valid', value =>
				value ? isValidTerraAddress(value) : false,
			),
	}),
})
