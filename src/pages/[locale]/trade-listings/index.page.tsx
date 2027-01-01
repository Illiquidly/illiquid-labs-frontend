import React from 'react'
import { useTranslation } from 'next-i18next/pages'
import NiceModal from '@ebay/nice-modal-react'

import {
	CollectionsBoxesIcon,
	FilterIcon,
	LookingForCompassIcon,
	TargetIcon,
} from 'assets/icons/mixed'

import {
	Accordion,
	AccordionTitle,
	Button,
	CheckboxCard,
	GridSwitch,
	MultiSelectAccordionInput,
	SearchInput,
	Tab,
	Tabs,
} from 'components/ui'

import { MultiSelectAccordionInputOption } from 'components/ui/multi-select-accordion-input/MultiSelectAccordionInput'
import useIsTablet from 'hooks/react/useIsTablet'
import useDebouncedValue from 'hooks/react/useDebouncedValue'
import useVerifiedCollections from 'hooks/query/useVerifiedCollections'
import useTradeListingsQuery from 'hooks/listings/useTradeListingsQuery'
import { makeStaticPaths, makeStaticProps } from 'lib/getStatic'
import { TRADE_STATE } from 'services/api/tradesService'

import { asyncAction } from 'utils/js/asyncAction'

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
	TradeListingsFilterModal,
	TradeListingsFilterModalProps,
} from 'components/trade-listings'
import useHeaderActions from 'hooks/useHeaderActions'

import { CreateListingHeader } from 'components/shared/header-actions/CreateListingHeader'
import * as ROUTES from 'constants/routes'
import { TRADE_LISTINGS_TYPE } from 'constants/listings'
import { GRID_TYPE, TradeGridController } from 'components/shared/trade'
import { LayoutContainer, Page } from 'components/layout'
import { asStringArray } from 'utils/js/asStringArray'

const getStaticProps = makeStaticProps(['common', 'trade-listings'])
const getStaticPaths = makeStaticPaths()
export { getStaticPaths, getStaticProps }

export default function TradeListings() {
	const { t } = useTranslation(['common', 'trade-listings'])

	useHeaderActions(<CreateListingHeader href={ROUTES.TRADE_CREATE_LISTING} />)

	const isTablet = useIsTablet()
	const [filtersExpanded, setFiltersExpanded] = React.useState(false)
	const { data: verifiedCollections, isFetched: verifiedCollectionsFetched } =
		useVerifiedCollections()

	const statusesLabels: Array<string> = asStringArray(t('trade-listings:statuses', {
		returnObjects: true,
	}))
	const statusOptions = [
		{
			label: statusesLabels[0],
			value: JSON.stringify([TRADE_STATE.Published, TRADE_STATE.Countered]),
		},
		{
			label: statusesLabels[1],
			value: JSON.stringify([TRADE_STATE.Cancelled, TRADE_STATE.Accepted]),
		},
		{
			label: statusesLabels[2],
			value: JSON.stringify([TRADE_STATE.Cancelled]),
		},
		{
			label: statusesLabels[3],
			value: JSON.stringify([TRADE_STATE.Published]),
		},
		{
			label: statusesLabels[4],
			value: JSON.stringify([TRADE_STATE.Countered]),
		},
		{
			label: statusesLabels[5],
			value: JSON.stringify([TRADE_STATE.Accepted]),
		},
	]
	const [gridType, setGridType] = React.useState(Boolean(GRID_TYPE.SMALL))

	const [search, setSearch] = React.useState('')
	const debouncedSearch = useDebouncedValue(search, 800)

	const [listingsType, setListingsType] = React.useState(
		TRADE_LISTINGS_TYPE.ALL_LISTINGS
	)

	const [statuses, setStatuses] = React.useState<
		MultiSelectAccordionInputOption[]
	>([statusOptions[0]])
	const [lookingForCollections, setLookingForCollections] = React.useState<
		MultiSelectAccordionInputOption[]
	>([])
	const [collections, setCollections] = React.useState<
		MultiSelectAccordionInputOption[]
	>([])

	const [myFavoritesChecked, setMyFavoritesChecked] = React.useState(false)

	const [counteredByMeChecked, setCounteredByMeChecked] = React.useState(false)

	const [lookingForLiquidAssetsChecked, setLookingForLiquidAssetsChecked] =
		React.useState(false)

	const {
		items: infiniteData,
		isLoading,
		favoriteTrades,
		loadMore,
		canLoadMore,
		isLastPage,
	} = useTradeListingsQuery({
		listingsType,
		statuses,
		lookingForCollections,
		collections,
		myFavoritesChecked,
		counteredByMeChecked,
		lookingForLiquidAssetsChecked,
		debouncedSearch,
	})

	const onFiltersClick = async () => {
		if (!isTablet) {
			setFiltersExpanded(prevFiltersExpanded => !prevFiltersExpanded)
			return
		}
		if (!verifiedCollectionsFetched) {
			return
		}
		const [, filters] = await asyncAction<TradeListingsFilterModalProps>(
			NiceModal.show(TradeListingsFilterModal, {
				statusOptions,
				verifiedCollections,
				statuses,
				lookingForCollections,
				collections,
				counteredByMeChecked,
				myFavoritesChecked,
				lookingForLiquidAssetsChecked,
			})
		)

		if (filters) {
			setStatuses(filters.statuses)
			setCollections(filters.collections)
			setLookingForCollections(filters.lookingForCollections)
			setCounteredByMeChecked(filters.counteredByMeChecked)
			setMyFavoritesChecked(filters.myFavoritesChecked)
			setLookingForLiquidAssetsChecked(filters.lookingForLiquidAssetsChecked)
		}
	}

	return (
		<Page title={t('title')}>
			<LayoutContainer>
				<div className='min-h-[1248px]'>
					<TabsSection>
						<Tabs
							onChange={e => setListingsType(e.target.value as TRADE_LISTINGS_TYPE)}
							value={listingsType}
							name='listings'
						>
							<Tab value={TRADE_LISTINGS_TYPE.ALL_LISTINGS}>
								{t('trade-listings:tabs:all-listings')}
							</Tab>
							<Tab value={TRADE_LISTINGS_TYPE.MY_LISTINGS}>
								{t('trade-listings:tabs:my-listings')}
							</Tab>
						</Tabs>
					</TabsSection>
					<FiltersSection>
						<SearchInputContainer>
							<SearchInput
								onChange={e => setSearch(e.target.value)}
								value={search}
								placeholder={t('trade-listings:filters:search-placeholder')}
							/>
						</SearchInputContainer>

						<FiltersButtonContainer>
							<FilterButton onClick={onFiltersClick}>
								<FilterIcon />
								<FiltersButtonLabel>{t('common:filters-label')}</FiltersButtonLabel>
							</FilterButton>
						</FiltersButtonContainer>
						{/* <SortSelectContainer /> */}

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
												{t('trade-listings:filters:status-label')}
											</AccordionTitle>
										}
									>
										<AccordionContentWrapper>
											<MultiSelectAccordionInput
												value={statuses}
												onChange={v => setStatuses(v)}
												accordionTitle={t('trade-listings:filters:status-label')}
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
												{t('trade-listings:filters:collections-label')}
											</AccordionTitle>
										}
									>
										<AccordionContentWrapper>
											<MultiSelectAccordionInput
												value={collections}
												onChange={v => setCollections(v)}
												accordionTitle={t(
													'trade-listings:filters:nft-collections-search-label'
												)}
												options={(verifiedCollections ?? [])?.map(
													({ collectionAddress, collectionName }) => ({
														label: collectionName,
														value: collectionAddress,
													})
												)}
												placeholder={t(
													'trade-listings:filters:search-collections-placeholder'
												)}
											/>
										</AccordionContentWrapper>
									</Accordion>
								</div>

								<div>
									<Accordion
										icon={<LookingForCompassIcon />}
										title={
											<AccordionTitle>
												{t('trade-listings:filters:looking-for-label')}
											</AccordionTitle>
										}
									>
										<AccordionContentWrapper>
											<MultiSelectAccordionInput
												value={lookingForCollections}
												onChange={v => setLookingForCollections(v)}
												accordionTitle={t(
													'trade-listings:filters:nft-collections-search-label'
												)}
												options={(verifiedCollections ?? [])?.map(
													({ collectionAddress, collectionName }) => ({
														label: collectionName,
														value: collectionAddress,
													})
												)}
												placeholder={t(
													'trade-listings:filters:search-collections-placeholder'
												)}
											/>
										</AccordionContentWrapper>
									</Accordion>
								</div>
								<div className='mb-2'>
									<CheckboxCard
										variant='medium'
										title={t('trade-listings:filters:my-favorites-label')}
										onChange={e => setMyFavoritesChecked(e.target.checked)}
										checked={myFavoritesChecked}
									/>
								</div>
								<div className='mb-2'>
									<CheckboxCard
										variant='medium'
										title={t('trade-listings:filters:countered-by-me-label')}
										onChange={e => setCounteredByMeChecked(e.target.checked)}
										checked={counteredByMeChecked}
									/>
								</div>
								<div className='mb-2'>
									<CheckboxCard
										variant='medium'
										title={t('trade-listings:filters:looking-for-liquid-assets-label')}
										onChange={e => setLookingForLiquidAssetsChecked(e.target.checked)}
										checked={lookingForLiquidAssetsChecked}
									/>
								</div>
							</DesktopFiltersSection>
						)}
						<div className='w-full'>
							<TradeGridController
								trades={infiniteData}
								isLoading={!infiniteData.length && isLoading}
								verifiedCollections={verifiedCollections}
								gridType={Number(gridType)}
								favoriteTrades={favoriteTrades}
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
