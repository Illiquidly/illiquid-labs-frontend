import { ReactNode } from 'react'

import { CoinAmount } from './CoinAmount'
import { ExchangeLine } from './ExchangeLine'

interface SectionProps {
	title: string
	className?: string
	children: ReactNode
}

const Section = ({ title, className, children }: SectionProps) => (
	<div className={className}>
		<div className='mb-1 text-base font-semibold leading-5 text-gray1000'>
			{title}
		</div>
		{children}
	</div>
)

export interface WithdrawalFee {
	amount: string | number
	currency: string
}

interface ExchangeSide {
	title: string
	content: ReactNode
}

interface Props {
	left: ExchangeSide
	right: ExchangeSide
	/** What the viewer pays to withdraw the assets once the offer is accepted. */
	fee?: WithdrawalFee
}

/** What each side of an offer gives. */
export const ExchangePreview = ({ left, right, fee }: Props) => (
	<>
		<div className='flex flex-col md:flex-row'>
			<Section className='flex-1' title={left.title}>
				{left.content}
			</Section>
			<ExchangeLine />
			<Section className='flex-1' title={right.title}>
				{right.content}
			</Section>
		</div>
		{fee && (
			<Section title='Withdrawal fees if accepted'>
				<CoinAmount amount={fee.amount} currency={fee.currency} />
			</Section>
		)}
	</>
)
