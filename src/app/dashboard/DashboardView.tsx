'use client'

import Image, { StaticImageData } from 'next/image'

import { LayoutContainer } from 'components/layout/LayoutContainer'
import { RadioGroup } from 'components/ui/RadioGroup'
import { ACTIVITY_TYPE, FEATURE_TYPE } from './constants'
import { FEATURE_BY_TYPE, FEATURE_TABS } from './features'
import { OffersPanel } from './OffersPanel'
import { useDashboardTabs } from './useDashboardTabs'
import { WalletAction } from './WalletAction'

interface ExploreListingsProps {
	listingsHref: string
	picture: StaticImageData
}

const ExploreListings = ({ listingsHref, picture }: ExploreListingsProps) => (
	<div className='flex flex-1 justify-between rounded-panel bg-dark400'>
		<div className='mx-4 my-12 flex flex-1 flex-col gap-3 sm:mx-8 sm:max-w-[517px] md:mx-[82px] md:my-[106px]'>
			<div className='text-xl font-semibold leading-8 text-gray1000 sm:text-4xl sm:leading-[44px]'>
				{"You aren't watching any listings yet."}
			</div>
			<div className='text-sm leading-5 text-gray700 sm:text-xl sm:font-medium sm:leading-8 sm:text-gray1000'>
				Go explore some offers from the community to find your next gem.
			</div>
			<div className='mt-2 flex'>
				<WalletAction href={listingsHref} label='Explore Listings' />
			</div>
		</div>
		<div className='mr-6 flex w-[124px] sm:mr-12 sm:w-[164px] md:mr-16 md:w-[280px]'>
			<Image
				src={picture}
				width={280}
				alt=''
				priority
				className='h-full w-full object-contain'
			/>
		</div>
	</div>
)

interface WatchListProps {
	featureType: FEATURE_TYPE
	onFeatureChange: (featureType: FEATURE_TYPE) => void
}

const WatchList = ({ featureType, onFeatureChange }: WatchListProps) => {
	const { listingsHref, picture } = FEATURE_BY_TYPE[featureType]

	return (
		<>
			<h1 className='m-0 text-[34px] font-bold leading-[48px]'>Your Watch List</h1>
			<div className='mb-6 mt-3 flex justify-between md:max-w-[410px]'>
				<RadioGroup
					variant='tab'
					name='feature'
					value={featureType}
					options={FEATURE_TABS}
					onChange={onFeatureChange}
				/>
			</div>
			<div className='mb-6 flex'>
				<ExploreListings listingsHref={listingsHref} picture={picture} />
			</div>
		</>
	)
}

interface ActivityProps {
	featureType: FEATURE_TYPE
	activityType: ACTIVITY_TYPE
	onActivityChange: (activityType: ACTIVITY_TYPE) => void
}

const Activity = ({
	featureType,
	activityType,
	onActivityChange,
}: ActivityProps) => {
	const { activityTabs } = FEATURE_BY_TYPE[featureType]

	return (
		<>
			<h1 className='m-0 text-[34px] font-bold leading-[48px]'>Activity</h1>
			<div className='my-6 flex justify-between md:max-w-[410px]'>
				<RadioGroup
					variant='tab'
					name='activityType'
					value={activityType}
					options={activityTabs}
					onChange={onActivityChange}
				/>
			</div>
			{/* Each list has its own page and filters, so switching starts fresh. */}
			<OffersPanel
				key={`${featureType}_${activityType}`}
				featureType={featureType}
				activityType={activityType}
			/>
		</>
	)
}

/** The user's watch list, and the offers they made and received. */
export const DashboardView = () => {
	const { activityType, setActivityType, featureType, setFeatureType } =
		useDashboardTabs()

	return (
		<LayoutContainer>
			<div className='flex flex-col pt-3 sm:pt-8'>
				<WatchList featureType={featureType} onFeatureChange={setFeatureType} />
				<Activity
					featureType={featureType}
					activityType={activityType}
					onActivityChange={setActivityType}
				/>
			</div>
		</LayoutContainer>
	)
}
