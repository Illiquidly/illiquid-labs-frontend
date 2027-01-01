import React from 'react'
import { useTranslation } from 'next-i18next/pages'
import NiceModal from '@ebay/nice-modal-react'

import { makeStaticPaths, makeStaticProps } from 'lib/getStatic'
import useHeaderActions from 'hooks/useHeaderActions'
import { CreateListingHeader } from 'components/shared/header-actions/CreateListingHeader'
import * as ROUTES from 'constants/routes'

import { RAFFLE_STATE } from 'services/api/rafflesService'
import { GRID_TYPE } from 'components/shared/raffle/GridController'
import {
	AccordionContentWrapper,
	DesktopFiltersSection,
	FilterButton,
	FiltersButtonContainer,
	FiltersButtonLabel,
	FiltersSection,
	GridSwitchContainer,
	ListingsNFTsContainer,
	SearchInputContainer,
	TabsSection,
} from 'components/raffle-listings'
import {
	CollectionsBoxesIcon,
	FilterIcon,
	TargetIcon,
} from 'assets/icons/mixed'
import useIsTablet from 'hooks/react/useIsTablet'
import useDebouncedValue from 'hooks/react/useDebouncedValue'
import useVerifiedCollections from 'hooks/query/useVerifiedCollections'
import useRaffleListingsQuery from 'hooks/listings/useRaffleListingsQuery'
import { RAFFLE_LISTINGS_TYPE } from 'constants/listings'
import { RaffleGridController } from 'components/shared/raffle'
import {
	RaffleListingsFilterModal,
	RaffleListingsFilterModalProps,
} from 'components/raffle-listings/modals'
import { asyncAction } from 'utils/js/asyncAction'
import { LayoutContainer, Page } from 'components/layout'
import {
	Accordion,
	AccordionTitle,
	Button,
	CheckboxCard,
	GridSwitch,
	MultiSelectAccordionInput,
	MultiSelectAccordionInputOption,
	SearchInput,
	Tab,
	Tabs,
} from 'components/ui'
import { asStringArray } from 'utils/js/asStringArray'

const getStaticProps = makeStaticProps(['common', 'raffle-listings'])
const getStaticPaths = makeStaticPaths()
export { getStaticPaths, getStaticProps }

export default function RaffleListings() {
	useHeaderActions(<CreateListingHeader href={ROUTES.RAFFLE_CREATE_LISTING} />)

	const { t } = useTranslation(['common', 'raffle-listings'])

	const isTablet = useIsTablet()
	const [filtersExpanded, setFiltersExpanded] = React.useState(false)
	const { data: verifiedCollections, isFetched: verifiedCollectionsFetched } =
		useVerifiedCollections()

	const [
		startedStatusLabel,
		closedStatusLabel,
		finishedStatusLabel,
		cancelledStatusLabel,
		claimedStatusLabel,
	]: Array<string> = asStringArray(t('raffle-listings:statuses', {
		returnObjects: true,
	}))

	const statusOptions = [
		{
			label: startedStatusLabel,
			value: JSON.stringify([RAFFLE_STATE.Started]),
		},
		{
			label: closedStatusLabel,
			value: JSON.stringify([RAFFLE_STATE.Closed]),
		},
		{
			label: finishedStatusLabel,
			value: JSON.stringify([RAFFLE_STATE.Finished]),
		},
		{
			label: cancelledStatusLabel,
			value: JSON.stringify([RAFFLE_STATE.Cancelled]),
		},
		{
			label: claimedStatusLabel,
			value: JSON.stringify([RAFFLE_STATE.Claimed]),
		},
	]

	const [defaultStatusOption] = statusOptions

	const [gridType, setGridType] = React.useState(Boolean(GRID_TYPE.SMALL))

	const [search, setSearch] = React.useState('')

	const [sort, setSort] = React.useState<'ASC' | 'DESC'>('ASC')
	const debouncedSearch = useDebouncedValue(search, 800)

	const [listingsType, setListingsType] = React.useState(
		RAFFLE_LISTINGS_TYPE.ALL_LISTINGS
	)

	const [statuses, setStatuses] = React.useState<
		MultiSelectAccordionInputOption[]
	>([defaultStatusOption])

	const [collections, setCollections] = React.useState<
		MultiSelectAccordionInputOption[]
	>([])

	const [myFavoritesChecked, setMyFavoritesChecked] = React.useState(false)

	const [participatedByMeChecked, setParticipatedByMeChecked] =
		React.useState(false)

	const [wonByMeChecked, setWonByMeChecked] = React.useState(false)

	const {
		items: infiniteData,
		isLoading,
		favoriteRaffles,
		loadMore,
		canLoadMore,
		isLastPage,
	} = useRaffleListingsQuery({
		listingsType,
		statuses,
		collections,
		myFavoritesChecked,
		participatedByMeChecked,
		wonByMeChecked,
		debouncedSearch,
		sort,
	})

	React.useEffect(() => {
		const fnc = {
			[RAFFLE_LISTINGS_TYPE.MY_LISTINGS]: () => {
				setSort('ASC')
				setStatuses([])
			},
			[RAFFLE_LISTINGS_TYPE.PAST_LISTINGS]: () => {
				setSort('DESC')
				setStatuses([
					{
						label: closedStatusLabel,
						value: JSON.stringify([RAFFLE_STATE.Closed]),
					},
					{
						label: finishedStatusLabel,
						value: JSON.stringify([RAFFLE_STATE.Finished]),
					},
					{
						label: claimedStatusLabel,
						value: JSON.stringify([RAFFLE_STATE.Claimed]),
					},
				])
			},
			[RAFFLE_LISTINGS_TYPE.ALL_LISTINGS]: () => {
				setSort('ASC')
				setStatuses([
					{
						label: startedStatusLabel,
						value: JSON.stringify([RAFFLE_STATE.Started]),
					},
				])
			},
		}[listingsType]

		fnc?.()
	}, [listingsType])

	const onFiltersClick = async () => {
		if (!isTablet) {
			setFiltersExpanded(prevFiltersExpanded => !prevFiltersExpanded)
			return
		}
		if (!verifiedCollectionsFetched) {
			return
		}

		const [, filters] = await asyncAction<RaffleListingsFilterModalProps>(
			NiceModal.show(RaffleListingsFilterModal, {
				statusOptions,
				verifiedCollections,
				statuses,
				collections,
				myFavoritesChecked,
				wonByMeChecked,
				participatedByMeChecked,
			} as RaffleListingsFilterModalProps)
		)

		if (filters) {
			setStatuses(filters.statuses)
			setCollections(filters.collections)
			setMyFavoritesChecked(filters.myFavoritesChecked)
			setParticipatedByMeChecked(filters.participatedByMeChecked)
			setWonByMeChecked(filters.wonByMeChecked)
		}
	}

	return (
		<Page title={t('title')}>
			<LayoutContainer>
				<div className='min-h-[1248px]'>
					<TabsSection>
						<Tabs
							onChange={e => setListingsType(e.target.value as RAFFLE_LISTINGS_TYPE)}
							value={listingsType}
							name='listings'
						>
							<Tab value={RAFFLE_LISTINGS_TYPE.ALL_LISTINGS}>
								{t('raffle-listings:tabs:all-listings')}
							</Tab>
							<Tab value={RAFFLE_LISTINGS_TYPE.MY_LISTINGS}>
								{t('raffle-listings:tabs:my-listings')}
							</Tab>
							<Tab value={RAFFLE_LISTINGS_TYPE.PAST_LISTINGS}>
								{t('raffle-listings:tabs:past-listings')}
							</Tab>
						</Tabs>
					</TabsSection>
					<FiltersSection>
						<SearchInputContainer>
							<SearchInput
								onChange={e => setSearch(e.target.value)}
								value={search}
								placeholder={t('raffle-listings:filters:search-placeholder')}
							/>
						</SearchInputContainer>

						<FiltersButtonContainer>
							<FilterButton onClick={onFiltersClick}>
								<FilterIcon />
								<FiltersButtonLabel>{t('common:filters-label')}</FiltersButtonLabel>
							</FilterButton>
						</FiltersButtonContainer>

						<GridSwitchContainer>
							<GridSwitch
								onChange={e => setGridType(e.target.checked)}
								checked={gridType}
							/>
						</GridSwitchContainer>
					</FiltersSection>
					<ListingsNFTsContainer>
						{filtersExpanded && (
							<DesktopFiltersSection>
								<div>
									<Accordion
										icon={<TargetIcon />}
										title={
											<AccordionTitle>
												{t('raffle-listings:filters:status-label')}
											</AccordionTitle>
										}
									>
										<AccordionContentWrapper>
											<MultiSelectAccordionInput
												value={statuses}
												onChange={v => setStatuses(v)}
												accordionTitle={t('raffle-listings:filters:status-label')}
												options={statusOptions}
											/>
										</AccordionContentWrapper>
									</Accordion>
								</div>
								<div>
									<Accordion
										icon={<CollectionsBoxesIcon />}
										title={
											<AccordionTitle>
												{t('raffle-listings:filters:collections-label')}
											</AccordionTitle>
										}
									>
										<AccordionContentWrapper>
											<MultiSelectAccordionInput
												value={collections}
												onChange={v => setCollections(v)}
												accordionTitle={t(
													'raffle-listings:filters:nft-collections-search-label'
												)}
												options={(verifiedCollections ?? [])?.map(
													({ collectionAddress, collectionName }) => ({
														label: collectionName,
														value: collectionAddress,
													})
												)}
												placeholder={t(
													'raffle-listings:filters:search-collections-placeholder'
												)}
											/>
										</AccordionContentWrapper>
									</Accordion>
								</div>

								<div className='mb-2'>
									<CheckboxCard
										variant='medium'
										title={t('raffle-listings:filters:my-favorites-label')}
										onChange={e => setMyFavoritesChecked(e.target.checked)}
										checked={myFavoritesChecked}
									/>
								</div>
								<div className='mb-2'>
									<CheckboxCard
										variant='medium'
										title={t('raffle-listings:filters:participated-by-me-label')}
										onChange={e => setParticipatedByMeChecked(e.target.checked)}
										checked={participatedByMeChecked}
									/>
								</div>

								<div className='mb-2'>
									<CheckboxCard
										variant='medium'
										title={t('raffle-listings:filters:won-by-me-label')}
										onChange={e => setWonByMeChecked(e.target.checked)}
										checked={wonByMeChecked}
									/>
								</div>
							</DesktopFiltersSection>
						)}
						<div className='w-full'>
							<RaffleGridController
								raffles={infiniteData}
								isLoading={!infiniteData.length && isLoading}
								verifiedCollections={verifiedCollections}
								gridType={Number(gridType)}
								favoriteRaffles={favoriteRaffles}
							/>
							<div className='flex w-full mt-[14px]'>
								{canLoadMore && (
									<Button
										disabled={isLastPage}
										fullWidth
										variant='dark'
										onClick={loadMore}
									>
										{t('common:show-more')}
									</Button>
								)}
							</div>
						</div>
					</ListingsNFTsContainer>
				</div>
			</LayoutContainer>
		</Page>
	)
}
