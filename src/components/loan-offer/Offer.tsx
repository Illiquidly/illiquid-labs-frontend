import { Button } from 'components/ui'
import { CARD_BASE } from 'components/create-listing'
import { useTranslation } from 'next-i18next/pages'
import React from 'react'
import { useFormContext } from 'react-hook-form'
import { TextAreaField, TextInputField, TokenInputField } from 'components/form'
import { cn } from 'utils/cn'
import { Title, Subtitle } from './styled'

export default function Offer() {
	const { t } = useTranslation(['common', 'loan', 'loan-listings'])
	const {
		getValues,
		register,
		formState: { isValid, errors },
	} = useFormContext()

	return (
		<div className={cn(CARD_BASE, 'flex-col p-4 gap-4')}>
			<div className='flex flex-col gap-0.5'>
				<Title>{t('loan-listings:loan-counter.offer-title')}</Title>
				<Subtitle>{t('loan-listings:loan-counter.offer-subtitle')}</Subtitle>
			</div>

			<div className='flex flex-col'>
				<TokenInputField
					label={t('loan-listings:loan-counter.token-label')}
					id='tokenAmount'
					{...register('tokenAmount')}
					fieldError={
						errors.tokenAmount && t(`common:errors.${errors.tokenAmount.message}`)
					}
					error={!!errors.tokenAmount}
					placeholder={t('loan:loan-details.tokens-placeholder', {
						token: getValues('tokenName'),
					})}
					tokenName={getValues('tokenName')}
				/>

				<div className='flex flex-col sm:flex-row gap-0 sm:gap-4'>
					<TextInputField
						label={t('loan:loan-details.interest-rate-label')}
						id='interestRate'
						{...register('interestRate')}
						fieldError={
							errors.interestRate &&
							t(`common:errors.${errors?.interestRate?.message}`)
						}
						iconRight={<div>%</div>}
						error={!!errors.interestRate}
						placeholder={t('loan:loan-details.interest-rate-placeholder')}
					/>

					<TextInputField
						label={t('loan:loan-details.loan-period-label')}
						id='loanPeriod'
						{...register('loanPeriod')}
						fieldError={
							errors.loanPeriod && t(`common:errors.${errors?.loanPeriod?.message}`)
						}
						error={!!errors.loanPeriod}
						placeholder={t('loan:loan-details.loan-period-placeholder')}
					/>
				</div>
				<TextAreaField
					label={t('loan:loan-details.text-area-label')}
					id='comment'
					{...register('comment')}
					style={{ height: '128px' }}
					placeholder={t('loan:loan-details.text-area-placeholder')}
				/>
			</div>

			<Button
				disabled={!isValid}
				type='submit'
				variant='gradient'
				size='extraLarge'
			>
				{t('loan-listings:loan-counter.review-offer')}
			</Button>
		</div>
	)
}
