import { CollectionsBoxesIcon } from 'assets/icons/mixed/CollectionsBoxesIcon'
import { TargetIcon } from 'assets/icons/mixed/TargetIcon'
import { Accordion } from 'components/ui/Accordion'
import { MultiSelectList } from 'components/ui/multi-select/MultiSelectList'
import { useVerifiedCollections } from 'modules/collections/useVerifiedCollections'
import { getStatusOptions } from 'modules/listings/filters'
import { SelectedFilters } from './useOffers'

interface Props {
	statesByStatus: Record<string, string[]>
	value: SelectedFilters
	onChange: (changedFilters: Partial<SelectedFilters>) => void
}

export const OffersFilters = ({ statesByStatus, value, onChange }: Props) => {
	const { collectionOptions } = useVerifiedCollections()

	const filters = [
		{
			name: 'statuses',
			title: 'Status',
			icon: <TargetIcon />,
			listTitle: 'Status',
			placeholder: undefined,
			options: getStatusOptions(statesByStatus),
		},
		{
			name: 'collections',
			title: 'Collections',
			icon: <CollectionsBoxesIcon />,
			listTitle: 'NFT Collection',
			placeholder: 'Search collections...',
			options: collectionOptions,
		},
	] as const

	return (
		<div className='flex flex-col sm:flex-row sm:gap-2 md:w-[308px] md:flex-col md:gap-0'>
			{filters.map(({ name, title, icon, listTitle, placeholder, options }) => (
				<div key={name} className='mb-2 sm:flex-1 md:flex-none'>
					<Accordion icon={icon} title={title}>
						<MultiSelectList
							title={listTitle}
							placeholder={placeholder}
							value={value[name]}
							onChange={selected => onChange({ [name]: selected })}
							options={options}
						/>
					</Accordion>
				</div>
			))}
		</div>
	)
}
