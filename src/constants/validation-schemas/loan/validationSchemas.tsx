import * as yup from 'yup'

export const SelectNFTStepSchema = yup.object().shape({
	selectedNFTs: yup.array().of(yup.object()),
})

export const LoanDetailsStepSchema = yup.object().shape({
	tokenAmount: yup
		.number()
		.transform((value: string, originalValue: string) =>
			originalValue.trim() === '' ? null : value,
		)
		.typeError('Token amount must be a number')
		.positive('Token amount must be a positive number'),

	tokenName: yup.string(),
	interestRate: yup
		.number()
		.transform((value: string, originalValue: string) =>
			originalValue.trim() === '' ? null : value,
		)
		.max(100, 'Interest rate must be in percentage')
		.integer('Interest rate must be an integer')
		.typeError('Interest rate must be a number')
		.min(0, 'Interest rate must be a positive number or zero'),

	loanPeriod: yup
		.number()
		.transform((value: string, originalValue: string) =>
			originalValue.trim() === '' ? null : value,
		)
		.test(
			'minimumReached',
			'Loan period must be minimum 2 days',
			function (value) {
				const { interestRate } = this.parent

				return Number(interestRate) > 0 ? +(value ?? 0) >= 2 : true
			},
		)
		.integer('Loan period must be an  integer')
		.typeError('Loan period must be a number')
		.min(0, 'Loan period must be a positive number or zero'),
})
