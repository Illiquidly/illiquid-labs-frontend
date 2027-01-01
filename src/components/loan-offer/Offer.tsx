import { Button } from 'components/ui'
import { CARD_BASE } from 'components/create-listing'
import React from 'react'
import { useFormContext } from 'react-hook-form'
import { TextAreaField, TextInputField, TokenInputField } from 'components/form'
import { LoanOfferForm } from 'types/loan/types'
import { cn } from 'utils/cn'
import { Title, Subtitle } from './styled'

export default function Offer() {
	const {
		getValues,
		register,
		formState: { isValid, errors },
	} = useFormContext<LoanOfferForm>()

	return (
		<div className={cn(CARD_BASE, 'flex-col p-4 gap-4')}>
			<div className='flex flex-col gap-0.5'>
				<Title>{"What would you like to do?"}</Title>
				<Subtitle>{"Enter the details here and we’ll send it to the user."}</Subtitle>
			</div>

			<div className='flex flex-col'>
				<TokenInputField
					label={"Loan amount"}
					id='tokenAmount'
					{...register('tokenAmount')}
					fieldError={
						errors.tokenAmount && errors.tokenAmount.message
					}
					error={!!errors.tokenAmount}
					placeholder={`Enter amount for ${getValues('tokenName')}`}
					tokenName={getValues('tokenName')}
				/>

				<div className='flex flex-col sm:flex-row gap-0 sm:gap-4'>
					<TextInputField
						label={"Interest rate offered"}
						id='interestRate'
						{...register('interestRate')}
						fieldError={
							errors.interestRate &&
							errors?.interestRate?.message
						}
						iconRight={<div>%</div>}
						error={!!errors.interestRate}
						placeholder={"Enter interest rate"}
					/>

					<TextInputField
						label={"Load period"}
						id='loanPeriod'
						{...register('loanPeriod')}
						fieldError={
							errors.loanPeriod && errors?.loanPeriod?.message
						}
						error={!!errors.loanPeriod}
						placeholder={"Enter loan period in days"}
					/>
				</div>
				<TextAreaField
					label={"Write a comment"}
					id='comment'
					{...register('comment')}
					style={{ height: '128px' }}
					placeholder={"Enter text"}
				/>
			</div>

			<Button
				disabled={!isValid}
				type='submit'
				variant='gradient'
				size='extraLarge'
			>
				{"Review Offer"}
			</Button>
		</div>
	)
}
