import { parseAsStringEnum, useQueryState } from 'nuqs'
import {
	WatchListTrade,
	WatchListRaffles,
	OutgoingRaffleOffers,
	IncomingRaffleOffers,
	WatchListLoans,
	IncomingLoanOffers,
	OutgoingLoanOffers,
} from 'components/dashboard'
import IncomingTradeOffers from 'components/dashboard/IncomingTradeOffers'
import OutgoingTradeOffers from 'components/dashboard/OutgoingTradeOffers'
import If from 'components/core/if-statement'
import { LayoutContainer, Page } from 'components/layout'
import { Tab, Tabs } from 'components/ui'

export enum ACTIVITY_TYPE {
	outgoingActivity = 'outgoing',
	incomingActivity = 'incoming',
}

export enum FEATURE_TYPE {
	trade = 'trade',
	raffle = 'raffle',
	loan = 'loan',
}

export default function Dashboard() {
	const [activityType, setActivityType] = useQueryState(
		'activityType',
		parseAsStringEnum<ACTIVITY_TYPE>(Object.values(ACTIVITY_TYPE)).withDefault(
			ACTIVITY_TYPE.incomingActivity,
		),
	)

	const [feature, setFeature] = useQueryState(
		'featureType',
		parseAsStringEnum<FEATURE_TYPE>(Object.values(FEATURE_TYPE)).withDefault(
			FEATURE_TYPE.trade,
		),
	)

	return (
		<Page title='Illiquid Labs | NFT Infrastructure'>
			<LayoutContainer>
				<div className='flex flex-col pt-3 sm:pt-8'>
					<div className='font-body text-[34px] font-bold leading-[48px]'>
						Your Watch List
					</div>
					<div className='flex justify-between md:max-w-[410px] my-3 mb-6'>
						<Tabs
							onChange={e => setFeature(e.target.value as FEATURE_TYPE)}
							value={feature}
							name='feature'
						>
							{Object.values(FEATURE_TYPE).map(feat => (
								<Tab key={feat} value={feat}>
									{feat === 'trade' ? 'Trades' : feat === 'raffle' ? 'Raffles' : 'Loans'}
								</Tab>
							))}
						</Tabs>
					</div>
					<div className='flex mb-6'>
						<If condition={feature === FEATURE_TYPE.trade}>
							<WatchListTrade />
						</If>
						<If condition={feature === FEATURE_TYPE.raffle}>
							<WatchListRaffles />
						</If>
						<If condition={feature === FEATURE_TYPE.loan}>
							<WatchListLoans />
						</If>
					</div>

					<div className='font-body text-[34px] font-bold leading-[48px]'>
						Activity
					</div>
					<div className='flex justify-between md:max-w-[410px] my-6'>
						<Tabs
							onChange={e => setActivityType(e.target.value as ACTIVITY_TYPE)}
							value={activityType}
							name='activityType'
						>
							<Tab value={ACTIVITY_TYPE.incomingActivity}>
								{feature === 'raffle' ? 'Selling Raffles' : 'Incoming Offers'}
							</Tab>
							<Tab value={ACTIVITY_TYPE.outgoingActivity}>
								{feature === 'raffle' ? 'Participating Raffles' : 'Outgoing Offers'}
							</Tab>
						</Tabs>
					</div>
					<div className='font-body text-[26px] font-semibold leading-6' />
					<If condition={feature === FEATURE_TYPE.trade}>
						<>
							{activityType === ACTIVITY_TYPE.incomingActivity && (
								<IncomingTradeOffers />
							)}
							{activityType === ACTIVITY_TYPE.outgoingActivity && (
								<OutgoingTradeOffers />
							)}
						</>
					</If>
					<If condition={feature === FEATURE_TYPE.raffle}>
						<>
							{activityType === ACTIVITY_TYPE.incomingActivity && (
								<IncomingRaffleOffers />
							)}
							{activityType === ACTIVITY_TYPE.outgoingActivity && (
								<OutgoingRaffleOffers />
							)}
						</>
					</If>
					<If condition={feature === FEATURE_TYPE.loan}>
						<>
							{activityType === ACTIVITY_TYPE.incomingActivity && (
								<IncomingLoanOffers />
							)}
							{activityType === ACTIVITY_TYPE.outgoingActivity && (
								<OutgoingLoanOffers />
							)}
						</>
					</If>
				</div>
			</LayoutContainer>
		</Page>
	)
}
