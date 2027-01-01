import { CloseIconSmall } from 'assets/icons/mixed/CloseIconSmall'
import { InputSearchIcon } from 'assets/icons/mixed/InputSearchIcon'
import { Checkbox } from 'components/ui/Checkbox'
import {
	CONTROL_INPUT_CLASS,
	getControlClass,
} from 'components/ui/controlStyles'
import { FilterOption } from 'types/options'
import { cn } from 'utils/cn'
import { isSelected, toggleOption } from './selection'
import { useOptionSearch } from './useOptionSearch'

interface OptionSearchProps {
	search: string
	onSearch: (search: string) => void
	placeholder?: string
}

const OptionSearch = ({ search, onSearch, placeholder }: OptionSearchProps) => (
	<div className='mx-1.5 flex'>
		<label className={cn(getControlClass(), 'border-2 py-2.5')}>
			<span className='mr-2.5 flex min-h-5 min-w-5 items-center justify-center hover:opacity-80'>
				<InputSearchIcon />
			</span>
			<input
				aria-label={placeholder ?? 'Search options'}
				placeholder={placeholder}
				value={search}
				onChange={event => onSearch(event.target.value)}
				className={CONTROL_INPUT_CLASS}
			/>
			{search && (
				<button
					type='button'
					aria-label='Clear search'
					className='flex min-h-5 min-w-5 items-center justify-center rounded-full bg-dark300 hover:opacity-80'
					onClick={() => onSearch('')}
				>
					<CloseIconSmall />
				</button>
			)}
		</label>
	</div>
)

interface OptionCheckboxProps {
	label: string
	isChecked: boolean
	onToggle: () => void
}

const OptionCheckbox = ({
	label,
	isChecked,
	onToggle,
}: OptionCheckboxProps) => (
	<div className='py-3.5'>
		<Checkbox
			checked={isChecked}
			onChange={onToggle}
			label={<span className='-my-0.5 ml-2.5'>{label}</span>}
		/>
	</div>
)

interface Props {
	value: FilterOption[]
	onChange: (selected: FilterOption[]) => void
	options: FilterOption[]
	title?: string
	placeholder?: string
	/** Drops the frame and makes the list taller, for when it is all a page shows. */
	isFullPage?: boolean
}

/** Always visible list of checkboxes with a search input above it. */
export const MultiSelectList = ({
	value,
	onChange,
	options,
	title,
	placeholder,
	isFullPage = false,
}: Props) => {
	const { search, setSearch, foundOptions } = useOptionSearch(options)

	return (
		<div
			className={cn(
				'flex flex-1 flex-col gap-4 bg-dark300',
				!isFullPage && 'rounded-button border-2 border-dark500 px-3 py-4.5',
			)}
		>
			<OptionSearch
				search={search}
				onSearch={setSearch}
				placeholder={placeholder}
			/>
			<div className='mx-1.5 h-px bg-dark500' />
			<div
				className={cn(
					'flex flex-col overflow-auto px-1.5 text-base font-medium leading-6',
					isFullPage ? 'max-h-[400px]' : 'max-h-[172px]',
				)}
			>
				{title && <div className='text-white/50'>{title}</div>}
				{foundOptions.map(option => (
					<OptionCheckbox
						key={option.value}
						label={option.label}
						isChecked={isSelected(value, option)}
						onToggle={() => onChange(toggleOption(value, option))}
					/>
				))}
			</div>
		</div>
	)
}
