import { useQuery } from '@tanstack/react-query'
import { LoansGridController } from 'components/shared/loan'
import { GRID_TYPE } from 'components/shared/loan/GridController'
import { ListingsYouMightLike } from 'components/listing-details/ListingsYouMightLike'
import { LOAN } from 'constants/useQueryKeys'
import useAddress from 'hooks/useAddress'
import useVerifiedCollections from 'hooks/query/useVerifiedCollections'
import { LoansService } from 'services/api'
import { Loan, LOAN_STATE } from 'services/api/loansService'
import { getNetworkName } from 'utils/blockchain/terraUtils'

export interface LoanListingsYouMightLikeProps {
	search: string
	loan?: Loan
}

function LoanListingsYouMightLike({
	search,
	loan,
}: LoanListingsYouMightLikeProps) {
	const networkName = getNetworkName()
	const myAddress = useAddress()
	const { data: verifiedCollections } = useVerifiedCollections()

	const { data: loans, isLoading } = useQuery({
		queryKey: [LOAN, networkName, search, myAddress],
		queryFn: async () =>
			LoansService.getAllLoans(
				networkName,
				{
					myAddress,
					search,
					states: [LOAN_STATE.Published],
					excludeMyLoans: true,
					excludeLoans: loan?.id ? [loan.id] : [],
				},
				{
					page: 1,
					limit: 15,
				},
			),
		retry: true,
	})

	return (
		<ListingsYouMightLike title={'Loan Listings You Might Like'}>
			<LoansGridController
				loans={loans?.data ?? []}
				isLoading={isLoading}
				verifiedCollections={verifiedCollections}
				gridType={Number(Boolean(GRID_TYPE.SMALL))}
			/>
		</ListingsYouMightLike>
	)
}

export default LoanListingsYouMightLike
