import { ReactNode } from 'react'

import { LunaIcon } from 'assets/icons/mixed/LunaIcon'
import { getNFTs } from 'modules/listings/assets'
import { Loan } from 'modules/loans/api/loansService'
import { LoanTermsFormValues } from 'modules/loans/types'
import { TOKEN_AMOUNT_DECIMALS } from 'modules/offers/constants'
import { ExchangePreview } from 'modules/offers/ExchangePreview'
import { OfferedAssets } from 'modules/offers/OfferedAssets'
import { pluralize } from 'utils/js/pluralize'

interface OfferTerm {
	label: string
	value: string
	icon?: ReactNode
}

const getOfferTerms = ({
	loanPeriod,
	tokenAmount,
	tokenName,
	interestRate,
}: LoanTermsFormValues): OfferTerm[] => {
	const interest = (Number(interestRate) / 100) * Number(tokenAmount)

	return [
		{ label: 'Loan Period', value: pluralize(Number(loanPeriod), 'day') },
		{
			label: 'Loan Amount',
			value: `${Number(tokenAmount).toFixed(TOKEN_AMOUNT_DECIMALS)} ${tokenName}`,
			icon: <LunaIcon />,
		},
		{
			label: 'Interest',
			value: `${interestRate}% (${interest} ${tokenName})`,
		},
	]
}

interface OfferTermsProps {
	terms: LoanTermsFormValues
}

const OfferTerms = ({ terms }: OfferTermsProps) => (
	<div className='flex flex-col gap-2'>
		{getOfferTerms(terms).map(({ label, value, icon }) => (
			<div
				key={label}
				className='flex w-full flex-col rounded-lg bg-dark300 px-3 py-4 font-semibold'
			>
				<div className='text-base leading-[19px] text-gray600'>{label}</div>
				<div className='flex gap-2 text-sm leading-[17px] text-gray1000'>
					{value}
					{icon}
				</div>
			</div>
		))}
	</div>
)

interface Props {
	loan: Loan
	terms: LoanTermsFormValues
}

/** Terms the user offers, and the collateral they get for it. */
export const LoanOfferPreview = ({ loan, terms }: Props) => (
	<ExchangePreview
		left={{
			title: 'Counter Offer',
			content: <OfferTerms terms={terms} />,
		}}
		right={{
			title: 'NFT Collateral',
			content: <OfferedAssets nfts={getNFTs(loan.loanInfo.associatedAssets)} />,
		}}
	/>
)
