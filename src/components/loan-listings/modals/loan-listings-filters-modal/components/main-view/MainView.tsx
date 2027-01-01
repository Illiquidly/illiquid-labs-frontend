import {
	TargetIcon,
	FilterArrowRightIcon,
	CollectionsBoxesIcon,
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
} from '../../LoanListingsFilterModal.styled'

interface MainViewProps {
	myFavoritesChecked: boolean
	setMyFavoritesChecked: (v: boolean) => void
	counteredByMeChecked: boolean
	setCounteredByMeChecked: (v: boolean) => void
	onNavigateStatuses: () => void
	onNavigateCollections: () => void
}

function MainView({
	myFavoritesChecked,
	setMyFavoritesChecked,
	counteredByMeChecked,
	setCounteredByMeChecked,

	onNavigateStatuses,
	onNavigateCollections,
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
				</FilterSection>
			</CheckboxesContainer>
		</>
	)
}

export default MainView
