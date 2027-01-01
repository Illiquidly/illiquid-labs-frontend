import React from 'react'
import { useTranslation } from 'next-i18next/pages'
import { parseAsStringEnum, useQueryState } from 'nuqs'
import { makeStaticPaths, makeStaticProps } from 'lib/getStatic'
import {
	Title,
	SectionTitle,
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

const getStaticProps = makeStaticProps([
	'common',
	'dashboard',
	'trade-listings',
	'trade',
	'raffle',
	'raffle-listings',
	'loan',
	'loan-listings',
])
const getStaticPaths = makeStaticPaths()
export { getStaticPaths, getStaticProps }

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
	const { t } = useTranslation(['common', 'dashboard'])
	const [activityType, setActivityType] = useQueryState(
		'activityType',
		parseAsStringEnum<ACTIVITY_TYPE>(Object.values(ACTIVITY_TYPE)).withDefault(
			ACTIVITY_TYPE.incomingActivity
		)
	)

	const [feature, setFeature] = useQueryState(
		'featureType',
		parseAsStringEnum<FEATURE_TYPE>(Object.values(FEATURE_TYPE)).withDefault(
			FEATURE_TYPE.trade
		)
	)

	return (
		<Page title={t('common:title')}>
			<LayoutContainer>
				<div className='flex flex-col pt-3 sm:pt-8'>
					<Title>{t('dashboard:watch-list.title')}</Title>
					<div className='flex justify-between md:max-w-[410px] my-3 mb-6'>
						<Tabs
							onChange={e => setFeature(e.target.value as FEATURE_TYPE)}
							value={feature}
							name='feature'
						>
							{Object.values(FEATURE_TYPE).map(feat => (
								<Tab key={feat} value={feat}>
									{t(`dashboard:features.${feat}`)}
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

					<Title>{t('dashboard:activity.title')}</Title>
					<div className='flex justify-between md:max-w-[410px] my-6'>
						<Tabs
							onChange={e => setActivityType(e.target.value as ACTIVITY_TYPE)}
							value={activityType}
							name='activityType'
						>
							<Tab value={ACTIVITY_TYPE.incomingActivity}>
								{t(`dashboard:${feature}s.activity.incoming`)}
							</Tab>
							<Tab value={ACTIVITY_TYPE.outgoingActivity}>
								{t(`dashboard:${feature}s.activity.outgoing`)}
							</Tab>
						</Tabs>
					</div>
					<SectionTitle />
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
