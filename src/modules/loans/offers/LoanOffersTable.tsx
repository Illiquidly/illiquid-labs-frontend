import { Column } from 'components/ui/DataTable'
import { LoadMoreButton } from 'components/ui/LoadMoreButton'
import { RelativeTime } from 'components/ui/RelativeTime'
import { BLOCKS_PER_DAY } from 'constants/core'
import { LoanOffer } from 'modules/loans/api/loanOffersService'
import { Loan } from 'modules/loans/api/loansService'
import { CoinsCell } from 'modules/offers/CoinsCell'
import { OfferActions } from 'modules/offers/OfferActions'
import { UsersTable } from 'modules/offers/UsersTable'
import { pluralize } from 'utils/js/pluralize'
import { useLoanOfferActions } from './useLoanOfferActions'
import { useLoanOffers } from './useLoanOffers'

const COLUMNS: Column<LoanOffer>[] = [
	{
		title: 'Tokens',
		render: ({ offerInfo }) => {
			const { principle } = offerInfo.terms

			return <CoinsCell coins={principle?.amount ? [principle] : []} />
		},
	},
	{
		title: 'Interest Rate (%)',
		render: ({ offerInfo }) => (
			<div className='min-w-[40px]'>{`${offerInfo.terms.interestRate} %`}</div>
		),
	},
	{
		title: 'Loan Period',
		render: ({ offerInfo }) => (
			<div className='min-w-[80px]'>
				{pluralize(
					Math.floor(offerInfo.terms.durationInBlocks / BLOCKS_PER_DAY),
					'day',
				)}
			</div>
		),
	},
	{
		title: 'Status',
		render: ({ offerInfo }) => (
			<div className='min-w-[60px]'>{offerInfo.state}</div>
		),
	},
	{
		title: 'Date',
		render: ({ offerInfo }) => (
			<div className='min-w-[90px]'>
				<RelativeTime date={offerInfo.listDate} />
			</div>
		),
	},
]

interface Props {
	loan: Loan
	/** Squares off the top corners, for a table directly below a card. */
	isAttachedToCard?: boolean
}

/** Offers made on a loan, with what the viewer can do about each. */
export const LoanOffersTable = ({ loan, isAttachedToCard }: Props) => {
	const offers = useLoanOffers(loan)
	const { getActions } = useLoanOfferActions(loan)

	return (
		<UsersTable
			isAttachedToCard={isAttachedToCard}
			rows={offers.items}
			getAddress={({ offerInfo }) => offerInfo.lender}
			getComment={({ offerInfo }) => offerInfo.comment}
			columns={[
				...COLUMNS,
				{
					title: '',
					hasActions: true,
					render: offer => (
						<OfferActions className='flex gap-2' actions={getActions(offer)} />
					),
				},
			]}
		>
			<LoadMoreButton className='mt-3' list={offers} />
		</UsersTable>
	)
}
