'use client'

import { CreateFlow } from 'modules/create-flow/CreateFlow'
import { LOAN_FLOW } from './loanFlow'
import { useCreateLoan } from './useCreateLoan'

export const CreateLoanView = () => {
	const createLoan = useCreateLoan()

	return <CreateFlow flow={LOAN_FLOW} onSubmit={createLoan} />
}
