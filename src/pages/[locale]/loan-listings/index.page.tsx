import { useTranslation } from 'next-i18next/pages'
import React from 'react'
import NiceModal from '@ebay/nice-modal-react'
import useHeaderActions from 'hooks/useHeaderActions'

import { makeStaticPaths, makeStaticProps } from 'lib/getStatic'

import { GRID_TYPE } from 'components/shared/loan/GridController'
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
} from 'components/loan-listings'
import {
	CollectionsBoxesIcon,
	FilterIcon,
	TargetIcon,
} from 'assets/icons/mixed'
import useIsTablet from 'hooks/react/useIsTablet'
import useDebouncedValue from 'hooks/react/useDebouncedValue'
import useVerifiedCollections from 'hooks/query/useVerifiedCollections'
import useLoanListingsQuery from 'hooks/listings/useLoanListingsQuery'
import MultiSelectAccordionInput, {
	MultiSelectAccordionInputOption,
} from 'components/ui/multi-select-accordion-input/MultiSelectAccordionInput'

import { CreateListingHeader } from 'components/shared/header-actions/CreateListingHeader'
import * as ROUTES from 'constants/routes'
import { LOAN_STATE } from 'services/api/loansService'
import { LoansGridController } from 'components/shared/loan'
import { LOAN_LISTINGS_TYPE } from 'constants/listings'
import {
	LoanListingsFilterModal,
	LoanListingsFilterModalProps,
} from 'components/loan-listings/modals/loan-listings-filters-modal'
import { asyncAction } from 'utils/js/asyncAction'
import { LayoutContainer, Page } from 'components/layout'
import {
	Accordion,
	AccordionTitle,
	Button,
	CheckboxCard,
	GridSwitch,
	SearchInput,
	Tab,
	Tabs,
} from 'components/ui'
import { asStringArray } from 'utils/js/asStringArray'

const getStaticProps = makeStaticProps(['common', 'loan-listings'])
const getStaticPaths = makeStaticPaths()
export { getStaticPaths, getStaticProps }

export default function LoanListings() {
	const { t } = useTranslation(['common', 'loan-listings'])

	useHeaderActions(<CreateListingHeader href={ROUTES.LOAN_CREATE_LISTING} />)

	const isTablet = useIsTablet()
	const [filtersExpanded, setFiltersExpanded] = React.useState(false)
	const { data: verifiedCollections, isFetched: verifiedCollectionsFetched } =
		useVerifiedCollections()

	const [
		activeStatusLabel,
		inactiveStatusLabel,
		publishedStatusLabel,
		startedStatusLabel,
		defaultedStatusLabel,
		endedStatusLabel,
		withdrawnLabel,
	]: Array<string> = asStringArray(t('loan-listings:statuses', {
		returnObjects: true,
	}))

	const statusOptions = [
		{
			label: activeStatusLabel,
			value: JSON.stringify([
				LOAN_STATE.Published,
				LOAN_STATE.Started,
				LOAN_STATE.PendingDefault,
			]),
		},
		{
			label: inactiveStatusLabel,
			value: JSON.stringify([LOAN_STATE.Ended, LOAN_STATE.Inactive]),
		},
		{
			label: publishedStatusLabel,
			value: JSON.stringify([LOAN_STATE.Published]),
		},
		{
			label: startedStatusLabel,
			value: JSON.stringify([LOAN_STATE.Started]),
		},
		{
			label: defaultedStatusLabel,
			value: JSON.stringify([LOAN_STATE.PendingDefault]),
		},
		{
			label: endedStatusLabel,
			value: JSON.stringify([LOAN_STATE.Ended]),
		},
		{
			label: withdrawnLabel,
			value: JSON.stringify([LOAN_STATE.Inactive, LOAN_STATE.Defaulted]),
		},
	]

	const [defaultStatusOption] = statusOptions

	const [gridType, setGridType] = React.useState(Boolean(GRID_TYPE.SMALL))

	const [search, setSearch] = React.useState('')
	const debouncedSearch = useDebouncedValue(search, 800)

	const [listingsType, setListingsType] = React.useState(
		LOAN_LISTINGS_TYPE.ALL_LISTINGS
	)

	const [statuses, setStatuses] = React.useState<
		MultiSelectAccordionInputOption[]
	>([defaultStatusOption])

	const [collections, setCollections] = React.useState<
		MultiSelectAccordionInputOption[]
	>([])

	const [myFavoritesChecked, setMyFavoritesChecked] = React.useState(false)

	const [counteredByMeChecked, setCounteredByMeChecked] = React.useState(false)

	const {
		items: infiniteData,
		isLoading,
		favoriteLoans,
		loadMore,
		canLoadMore,
		isLastPage,
	} = useLoanListingsQuery({
		listingsType,
		statuses,
		collections,
		myFavoritesChecked,
		counteredByMeChecked,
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

		const [, filters] = await asyncAction<LoanListingsFilterModalProps>(
			NiceModal.show(LoanListingsFilterModal, {
				statusOptions,
				verifiedCollections,
				statuses,
				collections,
				myFavoritesChecked,
				counteredByMeChecked,
			} as LoanListingsFilterModalProps)
		)

		if (filters) {
			setStatuses(filters.statuses)
			setCollections(filters.collections)
			setMyFavoritesChecked(filters.myFavoritesChecked)
			setCounteredByMeChecked(filters.counteredByMeChecked)
		}
	}

	return (
		<Page title={t('title')}>
			<LayoutContainer>
				<div className='min-h-[1248px]'>
					<TabsSection>
						<Tabs
							onChange={e => setListingsType(e.target.value as LOAN_LISTINGS_TYPE)}
							value={listingsType}
							name='listings'
						>
							<Tab value={LOAN_LISTINGS_TYPE.ALL_LISTINGS}>
								{t('loan-listings:tabs:all-listings')}
							</Tab>
							<Tab value={LOAN_LISTINGS_TYPE.MY_LISTINGS}>
								{t('loan-listings:tabs:my-listings')}
							</Tab>
							<Tab value={LOAN_LISTINGS_TYPE.FUNDED_BY_ME}>
								{t('loan-listings:tabs:funded-by-me')}
							</Tab>
						</Tabs>
					</TabsSection>
					<FiltersSection>
						<SearchInputContainer>
							<SearchInput
								onChange={e => setSearch(e.target.value)}
								value={search}
								placeholder={t('loan-listings:filters:search-placeholder')}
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
												{t('loan-listings:filters:status-label')}
											</AccordionTitle>
										}
									>
										<AccordionContentWrapper>
											<MultiSelectAccordionInput
												value={statuses}
												onChange={v => setStatuses(v)}
												accordionTitle={t('loan-listings:filters:status-label')}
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
												{t('loan-listings:filters:collections-label')}
											</AccordionTitle>
										}
									>
										<AccordionContentWrapper>
											<MultiSelectAccordionInput
												value={collections}
												onChange={v => setCollections(v)}
												accordionTitle={t(
													'loan-listings:filters:nft-collections-search-label'
												)}
												options={(verifiedCollections ?? [])?.map(
													({ collectionAddress, collectionName }) => ({
														label: collectionName,
														value: collectionAddress,
													})
												)}
												placeholder={t(
													'loan-listings:filters:search-collections-placeholder'
												)}
											/>
										</AccordionContentWrapper>
									</Accordion>
								</div>

								<div className='mb-2'>
									<CheckboxCard
										variant='medium'
										title={t('loan-listings:filters:countered-by-me-label')}
										onChange={e => setCounteredByMeChecked(e.target.checked)}
										checked={counteredByMeChecked}
									/>
								</div>

								<div className='mb-2'>
									<CheckboxCard
										variant='medium'
										title={t('loan-listings:filters:my-favorites-label')}
										onChange={e => setMyFavoritesChecked(e.target.checked)}
										checked={myFavoritesChecked}
									/>
								</div>
							</DesktopFiltersSection>
						)}
						<div className='w-full'>
							<LoansGridController
								loans={infiniteData}
								isLoading={!infiniteData.length && isLoading}
								verifiedCollections={verifiedCollections}
								gridType={Number(gridType)}
								favoriteLoans={favoriteLoans}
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
