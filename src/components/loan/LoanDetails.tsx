import { TextAreaField, TextInputField, TokenInputField } from 'components/form'
import { NavigationFooter } from 'components/shared/navigation-footer'
import React from 'react'
import { useFormContext } from 'react-hook-form'
import { LoanFormStepsProps } from 'types'
import {
	ContentCard,
	ContentCardSubtitle,
	ContentCardTitle,
	ContentCardWrapper,
} from './LoanDetails.styled'

type LoanDetailsProps = {
	goNextStep: () => void
	goBackStep: () => void
}

export const LoanDetails = ({ goNextStep, goBackStep }: LoanDetailsProps) => {
	const {
		getValues,
		register,
		formState: { isValid, errors },
	} = useFormContext<LoanFormStepsProps>()

	return (
		<ContentCardWrapper>
			<ContentCard>
				<ContentCardTitle>{"What are you looking for?"}</ContentCardTitle>
				<ContentCardSubtitle>{"Define your ideal terms for the loan that people can view and accept, or counter offer."}</ContentCardSubtitle>

				<TokenInputField
					label={"Tokens I'm interested in"}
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
			</ContentCard>

			{/* Footer Navigation Section */}
			<NavigationFooter
				goBackStep={goBackStep}
				goNextStep={goNextStep}
				isNextButtonDisabled={!isValid}
			/>
		</ContentCardWrapper>
	)
}
