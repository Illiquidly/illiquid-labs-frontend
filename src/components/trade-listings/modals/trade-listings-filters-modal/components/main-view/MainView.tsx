import {
	TargetIcon,
	FilterArrowRightIcon,
	CollectionsBoxesIcon,
	LookingForCompassIcon,
} from 'assets/icons/mixed'
import { Checkbox } from 'components/ui/checkbox'
import { useTranslation } from 'next-i18next/pages'
import React from 'react'
import { FilterIconButton } from 'components/listings-filters'

import {
	FiltersContainer,
	FilterSection,
	FilterText,
	FilterAction,
	CheckboxesContainer,
} from '../../TradeListingsFilterModal.styled'

interface MainViewProps {
	counteredByMeChecked: boolean
	setCounteredByMeChecked: (v: boolean) => void
	myFavoritesChecked: boolean
	setMyFavoritesChecked: (v: boolean) => void
	lookingForLiquidAssetsChecked: boolean
	setLookingForLiquidAssetsChecked: (v: boolean) => void
	onNavigateStatuses: () => void
	onNavigateCollections: () => void
	onNavigateLookingFor: () => void
}

function MainView({
	counteredByMeChecked,
	setCounteredByMeChecked,
	myFavoritesChecked,
	setMyFavoritesChecked,
	lookingForLiquidAssetsChecked,
	setLookingForLiquidAssetsChecked,
	onNavigateStatuses,
	onNavigateCollections,
	onNavigateLookingFor,
}: MainViewProps) {
	const { t } = useTranslation(['common', 'trade-listings'])

	return (
		<>
			<FiltersContainer>
				<FilterSection onClick={onNavigateStatuses}>
					<TargetIcon />
					<FilterText>{t('trade-listings:filters:status-label')}</FilterText>
					<FilterAction>
						<FilterIconButton className='py-[5.59px] px-[8.30px]'>
							<FilterArrowRightIcon width='100%' height='100%' />
						</FilterIconButton>
					</FilterAction>
				</FilterSection>
				<FilterSection onClick={onNavigateCollections}>
					<CollectionsBoxesIcon />
					<FilterText>{t('trade-listings:filters:collections-label')}</FilterText>
					<FilterAction>
						<FilterIconButton className='py-[5.59px] px-[8.30px]'>
							<FilterArrowRightIcon width='100%' height='100%' />
						</FilterIconButton>
					</FilterAction>
				</FilterSection>
				<FilterSection onClick={onNavigateLookingFor}>
					<LookingForCompassIcon />
					<FilterText>{t('trade-listings:filters:looking-for-label')}</FilterText>
					<FilterAction>
						<FilterIconButton className='py-[5.59px] px-[8.30px]'>
							<FilterArrowRightIcon width='100%' height='100%' />
						</FilterIconButton>
					</FilterAction>
				</FilterSection>
			</FiltersContainer>
			<CheckboxesContainer>
				<FilterSection>
					<Checkbox
						checked={myFavoritesChecked}
						onChange={e => setMyFavoritesChecked(e.target.checked)}
						label={
							<FilterText>{t('trade-listings:filters:my-favorites-label')}</FilterText>
						}
					/>

					<div className='flex-1' />
				</FilterSection>
				<FilterSection>
					<Checkbox
						checked={counteredByMeChecked}
						onChange={e => setCounteredByMeChecked(e.target.checked)}
						label={
							<FilterText>
								{t('trade-listings:filters:countered-by-me-label')}
							</FilterText>
						}
					/>

					<div className='flex-1' />
				</FilterSection>
				<FilterSection>
					<Checkbox
						checked={lookingForLiquidAssetsChecked}
						onChange={e => setLookingForLiquidAssetsChecked(e.target.checked)}
						label={
							<FilterText>
								{t('trade-listings:filters:looking-for-liquid-assets-label')}
							</FilterText>
						}
					/>
					<div className='flex-1' />
				</FilterSection>
			</CheckboxesContainer>
		</>
	)
}

export default MainView
