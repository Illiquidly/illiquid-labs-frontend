import { ReactNode, useState } from 'react'

import { Dropdown } from 'components/ui/dropdown/Dropdown'
import { Select } from 'components/ui/dropdown/Select'
import { MultiSelectList } from 'components/ui/multi-select/MultiSelectList'
import { SearchInput } from 'components/ui/SearchInput'
import { NFTFilters } from './useNFTFilters'

const SearchRow = ({
	search,
	onSearchChange,
	sort,
}: Pick<NFTFilters, 'search' | 'onSearchChange' | 'sort'>) => (
	<div className='flex min-h-[50px] gap-3 md:pr-2.5'>
		<div className='flex flex-1'>
			<SearchInput value={search} onChange={onSearchChange} />
		</div>
		{sort && (
			<div className='hidden max-w-[206px] flex-1 md:flex'>
				<Select
					value={sort.value}
					options={sort.options}
					onChange={sort.onChange}
				/>
			</div>
		)}
	</div>
)

interface CollectionsRowProps extends Pick<NFTFilters, 'collections' | 'sort'> {
	action?: ReactNode
}

/** Stays in view while scrolling. Both dropdowns open below the row, over its full width. */
const CollectionsRow = ({ collections, sort, action }: CollectionsRowProps) => {
	const [dropdownAnchor, setDropdownAnchor] = useState<HTMLDivElement | null>(
		null,
	)

	return (
		<div className='sticky top-0 z-header bg-dark100 md:hidden'>
			<div className='mt-2 flex h-[50px] gap-2.5'>
				<Dropdown label='Collections' anchor={dropdownAnchor}>
					{() => (
						<MultiSelectList
							placeholder='Type here to search...'
							value={collections.value}
							options={collections.options}
							onChange={collections.onChange}
						/>
					)}
				</Dropdown>
				{sort && (
					<Select
						anchor={dropdownAnchor}
						value={sort.value}
						options={sort.options}
						onChange={sort.onChange}
					/>
				)}
			</div>
			<div ref={setDropdownAnchor} className='w-full' />
			{action && <div className='mt-2 flex pb-4 sm:pb-8'>{action}</div>}
		</div>
	)
}

interface Props {
	filters: NFTFilters
	/** Button shown below the filters on small screens. */
	action?: ReactNode
}

/** Search and sort. Below desktop size it also has the collections, which are a sidebar there. */
export const NFTFilterBar = ({ filters, action }: Props) => {
	const { search, onSearchChange, sort, collections } = filters

	return (
		<>
			<SearchRow search={search} onSearchChange={onSearchChange} sort={sort} />
			<CollectionsRow collections={collections} sort={sort} action={action} />
		</>
	)
}
