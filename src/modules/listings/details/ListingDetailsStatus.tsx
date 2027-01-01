import { LayoutContainer } from 'components/layout/LayoutContainer'
import { Loader } from 'components/ui/loader/Loader'

interface Props {
	isLoading: boolean
}

/** Shown instead of a listing that is still loading or doesn't exist. */
export const ListingDetailsStatus = ({ isLoading }: Props) => (
	<LayoutContainer>
		<div className='flex h-screen items-center justify-center'>
			{isLoading ? (
				<Loader />
			) : (
				<div className='text-center text-xl font-semibold leading-8'>
					We couldn’t find this listing. It may have been removed.
				</div>
			)}
		</div>
	</LayoutContainer>
)
