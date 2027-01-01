import * as yup from 'yup'

import { numberField } from 'utils/validation/numberField'

export const LoanDetailsStepSchema = yup.object().shape({
	tokenAmount: numberField('Token amount must be a number').positive(
		'Token amount must be a positive number',
	),

	tokenName: yup.string(),
	interestRate: numberField('Interest rate must be a number')
		.max(100, 'Interest rate must be in percentage')
		.integer('Interest rate must be an integer')
		.min(0, 'Interest rate must be a positive number or zero'),

	loanPeriod: numberField('Loan period must be a number')
		.test(
			'minimumReached',
			'Loan period must be minimum 2 days',
			function (value) {
				const { interestRate } = this.parent

				return Number(interestRate) > 0 ? +(value ?? 0) >= 2 : true
			},
		)
		.integer('Loan period must be an  integer')
		.min(0, 'Loan period must be a positive number or zero'),
})
