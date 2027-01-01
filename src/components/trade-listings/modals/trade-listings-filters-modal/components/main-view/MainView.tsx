import {
	TargetIcon,
	FilterArrowRightIcon,
	CollectionsBoxesIcon,
	LookingForCompassIcon,
} from 'assets/icons/mixed'
import { Checkbox } from 'components/ui/checkbox'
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

	return (
		<>
			<FiltersContainer>
				<FilterSection onClick={onNavigateStatuses}>
					<TargetIcon />
					<FilterText>{"Status"}</FilterText>
					<FilterAction>
						<FilterIconButton className='py-[5.59px] px-[8.30px]'>
							<FilterArrowRightIcon width='100%' height='100%' />
						</FilterIconButton>
					</FilterAction>
				</FilterSection>
				<FilterSection onClick={onNavigateCollections}>
					<CollectionsBoxesIcon />
					<FilterText>{"Collections"}</FilterText>
					<FilterAction>
						<FilterIconButton className='py-[5.59px] px-[8.30px]'>
							<FilterArrowRightIcon width='100%' height='100%' />
						</FilterIconButton>
					</FilterAction>
				</FilterSection>
				<FilterSection onClick={onNavigateLookingFor}>
					<LookingForCompassIcon />
					<FilterText>{"Looking for"}</FilterText>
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
							<FilterText>{"My favorites"}</FilterText>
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
								{"Countered by me"}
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
								{"Looking for liquid assets"}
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
