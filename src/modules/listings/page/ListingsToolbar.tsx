import { FilterIcon } from 'assets/icons/mixed/FilterIcon'
import { Button } from 'components/ui/button/Button'
import { SearchInput } from 'components/ui/SearchInput'
import { GridSwitch } from './GridSwitch'

interface Props {
	search: string
	onSearchChange: (search: string) => void
	onFiltersClick: () => void
	isCompact: boolean
	onCompactChange: (isCompact: boolean) => void
}

/** Search, filters button and grid density above the listings. */
export const ListingsToolbar = ({
	search,
	onSearchChange,
	onFiltersClick,
	isCompact,
	onCompactChange,
}: Props) => (
	<div className='mt-3 flex min-h-12 gap-3 sm:mt-5 md:mt-3'>
		<div className='order-1 flex flex-1 md:order-2'>
			<SearchInput value={search} onChange={onSearchChange} />
		</div>
		<div className='order-2 flex md:order-1'>
			<Button
				fullWidth
				variant='secondary'
				className='items-center justify-center gap-3'
				onClick={onFiltersClick}
			>
				<FilterIcon />
				<span className='hidden md:block'>Filters</span>
			</Button>
		</div>
		<div className='order-4 hidden md:flex'>
			<GridSwitch
				checked={isCompact}
				onChange={event => onCompactChange(event.target.checked)}
			/>
		</div>
	</div>
)
