import { useFormContext, useFormState } from 'react-hook-form'

import { LunaIcon } from 'assets/icons/mixed/LunaIcon'
import { DEFAULT_TOKEN_NAME } from 'constants/core'
import { ConfirmComment } from 'modules/create-flow/ConfirmComment'
import { ConfirmNFTs } from 'modules/create-flow/ConfirmNFTs'
import { ConfirmValues } from 'modules/create-flow/ConfirmValues'
import { CONFIRM_SUBTITLE, DETAILS_STEP } from 'modules/create-flow/constants'
import { SelectNFTStepSchema } from 'modules/create-flow/selectNFTsSchema'
import { SelectNFTsStep } from 'modules/create-flow/SelectNFTsStep'
import { StepCard } from 'modules/create-flow/StepCard'
import { Flow } from 'modules/create-flow/types'
import { LoanDetailsStepSchema } from 'modules/loans/loanSchema'
import { LoanTermsFields } from 'modules/loans/LoanTermsFields'
import { LoanFormValues } from 'modules/loans/types'

const LoanDetailsStep = () => {
	const { isValid } = useFormState()

	return (
		<StepCard
			title='What are you looking for?'
			subtitle='Define your ideal terms for the loan that people can view and accept, or counter offer.'
			isNextDisabled={!isValid}
		>
			<LoanTermsFields amountLabel="Tokens I'm interested in" />
		</StepCard>
	)
}

const ConfirmLoanStep = () => {
	const { getValues } = useFormContext<LoanFormValues>()
	const { tokenAmount, tokenName, interestRate, loanPeriod, comment } =
		getValues()

	return (
		<StepCard
			title='Let’s double check everything looks good'
			subtitle={CONFIRM_SUBTITLE}
		>
			<ConfirmNFTs title='Collateral you’re offering' />
			<ConfirmValues
				title='Loan Details'
				editStep={DETAILS_STEP}
				values={[
					{ label: `${tokenAmount} ${tokenName}`, icon: <LunaIcon /> },
					{ label: `${interestRate}% interest` },
					{ label: `${loanPeriod} day loan` },
				]}
			/>
			<ConfirmComment comment={comment} />
		</StepCard>
	)
}

export const LOAN_FLOW: Flow<LoanFormValues> = {
	title: 'Loan NFTs',
	steps: [
		{
			label: 'Select NFTs',
			schema: SelectNFTStepSchema,
			render: () => (
				<SelectNFTsStep
					question='Which NFTs are you looking to provide as collateral'
					description='These items will be included in the loan listing'
					submitLabel='Add NFTs to Loan'
				/>
			),
		},
		{
			label: 'Loan Details',
			schema: LoanDetailsStepSchema,
			render: () => <LoanDetailsStep />,
		},
		{ label: 'Confirm Listing', render: () => <ConfirmLoanStep /> },
	],
	defaultValues: { selectedNFTs: [], tokenName: DEFAULT_TOKEN_NAME },
	success: {
		message: 'Your Loan has been successfully created!',
		restartLabel: 'Create Another',
		listing: {
			label: 'Your Loan URL',
			shareText: 'Checkout my loan on Illiquid Labs',
		},
	},
}
