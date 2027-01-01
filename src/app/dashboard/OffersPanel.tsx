import { EmptyState } from 'components/ui/EmptyState'
import { ACTIVITY_TYPE, FEATURE_TYPE } from './constants'
import { Feature, FEATURE_BY_TYPE, ListingByFeature } from './features'
import { OffersFilters } from './OffersFilters'
import { OffersList } from './OffersList'
import { useOffers } from './useOffers'
import { WalletAction } from './WalletAction'

interface NoOffersProps {
	hint: string
	exploreHref: string
	exploreLabel: string
}

/** Shown to users without any offers, with a way to find listings. */
const NoOffers = ({ hint, exploreHref, exploreLabel }: NoOffersProps) => (
	<div className='rounded-panel bg-dark400 shadow-small'>
		<EmptyState
			message={
				<>
					{"You don't have any offers yet."}
					<br />
					{hint}
				</>
			}
			action={<WalletAction href={exploreHref} label={exploreLabel} />}
		/>
	</div>
)

interface Props<Type extends FEATURE_TYPE> {
	featureType: Type
	activityType: ACTIVITY_TYPE
}

/** Listings with offers the user made or received, filterable by status and collection. */
export const OffersPanel = <Type extends FEATURE_TYPE>({
	featureType,
	activityType,
}: Props<Type>) => {
	const feature: Feature<ListingByFeature[Type]> = FEATURE_BY_TYPE[featureType]
	const offers = useOffers(activityType, feature)

	return (
		<div className='flex flex-col gap-6 pb-12'>
			<h2 className='m-0 text-[26px] font-semibold leading-6'>{feature.title}</h2>
			{offers.hasNoOffers ? (
				<NoOffers
					hint={feature.noOffersHint}
					exploreHref={feature.listingsHref}
					exploreLabel={feature.exploreLabel}
				/>
			) : (
				<div className='flex min-h-[960px] w-full flex-col gap-3 pb-12 md:flex-row md:gap-6'>
					<OffersFilters
						statesByStatus={feature.statesByStatus}
						value={offers.filters}
						onChange={offers.changeFilters}
					/>
					<OffersList offers={offers} Card={feature.Card} />
				</div>
			)}
		</div>
	)
}
