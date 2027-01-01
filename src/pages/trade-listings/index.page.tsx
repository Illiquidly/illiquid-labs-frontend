import React from 'react'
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

export default function TradeListings() {

	useHeaderActions(<CreateListingHeader href={ROUTES.TRADE_CREATE_LISTING} />)

	const isTablet = useIsTablet()
	const [filtersExpanded, setFiltersExpanded] = React.useState(false)
	const { data: verifiedCollections, isFetched: verifiedCollectionsFetched } =
		useVerifiedCollections()

	const statusesLabels: Array<string> = ["Active","Inactive","Cancelled","Published","Countered","Accepted"]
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
		<Page title={"Illiquid Labs | NFT Infrastructure"}>
			<LayoutContainer>
				<div className='min-h-[1248px]'>
					<TabsSection>
						<Tabs
							onChange={e => setListingsType(e.target.value as TRADE_LISTINGS_TYPE)}
							value={listingsType}
							name='listings'
						>
							<Tab value={TRADE_LISTINGS_TYPE.ALL_LISTINGS}>
								{"All Listings"}
							</Tab>
							<Tab value={TRADE_LISTINGS_TYPE.MY_LISTINGS}>
								{"My Listings"}
							</Tab>
						</Tabs>
					</TabsSection>
					<FiltersSection>
						<SearchInputContainer>
							<SearchInput
								onChange={e => setSearch(e.target.value)}
								value={search}
								placeholder={"Search"}
							/>
						</SearchInputContainer>

						<FiltersButtonContainer>
							<FilterButton onClick={onFiltersClick}>
								<FilterIcon />
								<FiltersButtonLabel>{"Filters"}</FiltersButtonLabel>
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
												{"Status"}
											</AccordionTitle>
										}
									>
										<AccordionContentWrapper>
											<MultiSelectAccordionInput
												value={statuses}
												onChange={v => setStatuses(v)}
												accordionTitle={"Status"}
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
												{"Collections"}
											</AccordionTitle>
										}
									>
										<AccordionContentWrapper>
											<MultiSelectAccordionInput
												value={collections}
												onChange={v => setCollections(v)}
												accordionTitle={"NFT Collection"}
												options={(verifiedCollections ?? [])?.map(
													({ collectionAddress, collectionName }) => ({
														label: collectionName,
														value: collectionAddress,
													})
												)}
												placeholder={"Search collections..."}
											/>
										</AccordionContentWrapper>
									</Accordion>
								</div>

								<div>
									<Accordion
										icon={<LookingForCompassIcon />}
										title={
											<AccordionTitle>
												{"Looking for"}
											</AccordionTitle>
										}
									>
										<AccordionContentWrapper>
											<MultiSelectAccordionInput
												value={lookingForCollections}
												onChange={v => setLookingForCollections(v)}
												accordionTitle={"NFT Collection"}
												options={(verifiedCollections ?? [])?.map(
													({ collectionAddress, collectionName }) => ({
														label: collectionName,
														value: collectionAddress,
													})
												)}
												placeholder={"Search collections..."}
											/>
										</AccordionContentWrapper>
									</Accordion>
								</div>
								<div className='mb-2'>
									<CheckboxCard
										variant='medium'
										title={"My favorites"}
										onChange={e => setMyFavoritesChecked(e.target.checked)}
										checked={myFavoritesChecked}
									/>
								</div>
								<div className='mb-2'>
									<CheckboxCard
										variant='medium'
										title={"Countered by me"}
										onChange={e => setCounteredByMeChecked(e.target.checked)}
										checked={counteredByMeChecked}
									/>
								</div>
								<div className='mb-2'>
									<CheckboxCard
										variant='medium'
										title={"Looking for liquid assets"}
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
										{"Show more"}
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
