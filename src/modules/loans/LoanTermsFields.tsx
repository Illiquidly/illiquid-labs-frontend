import { useFormContext } from 'react-hook-form'

import { TextAreaField } from 'components/form/TextAreaField'
import { TextField } from 'components/form/TextField'
import { TokenField } from 'components/form/TokenField'

interface Props {
	amountLabel: string
}

/** Terms of a loan. Used when creating and editing a loan, and when making an offer on one. */
export const LoanTermsFields = ({ amountLabel }: Props) => {
	const { getValues } = useFormContext()
	const tokenName = getValues('tokenName')

	return (
		<>
			<TokenField
				name='tokenAmount'
				label={amountLabel}
				placeholder={`Enter amount for ${tokenName}`}
				tokenName={tokenName}
			/>
			<div className='flex flex-col sm:flex-row sm:gap-4'>
				<TextField
					name='interestRate'
					label='Interest rate offered'
					placeholder='Enter interest rate'
					iconRight={<div>%</div>}
				/>
				<TextField
					name='loanPeriod'
					label='Loan period'
					placeholder='Enter loan period in days'
				/>
			</div>
			<TextAreaField
				name='comment'
				label='Write a comment'
				placeholder='Enter text'
			/>
		</>
	)
}
