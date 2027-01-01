import NiceModal from '@ebay/nice-modal-react'
import { ReactNode } from 'react'

import { ChevronLeftIcon } from 'assets/icons/mixed/ChevronLeftIcon'
import { CloseIconSmall } from 'assets/icons/mixed/CloseIconSmall'
import { FilterArrowRightIcon } from 'assets/icons/mixed/FilterArrowRightIcon'
import { Modal } from 'components/dialogs/Modal'
import { Button } from 'components/ui/button/Button'
import { Checkbox } from 'components/ui/Checkbox'
import { MultiSelectList } from 'components/ui/multi-select/MultiSelectList'
import { ListingsFilters } from 'modules/listings/types'
import { cn } from 'utils/cn'
import { SelectFilter } from './getSelectFilters'
import { FiltersConfig } from './types'
import { FilterFields } from './useFilterFields'
import { useListingsFiltersModal } from './useListingsFiltersModal'

const HEADER_BUTTON_CLASS = 'inline-flex size-6 items-center justify-center p-1'

interface HeaderProps {
	/** Returns to the list of filters. Left out while that list is showing. */
	onBack?: () => void
	onClose: () => void
}

const Header = ({ onBack, onClose }: HeaderProps) => (
	<div className='flex h-[59px] items-center justify-end px-6'>
		{onBack && (
			<button
				type='button'
				aria-label='Back to all filters'
				className={cn(HEADER_BUTTON_CLASS, 'mr-auto')}
				onClick={onBack}
			>
				<ChevronLeftIcon width='100%' height='100%' />
			</button>
		)}
		<button
			type='button'
			aria-label='Close filters'
			className={HEADER_BUTTON_CLASS}
			onClick={onClose}
		>
			<CloseIconSmall width='100%' height='100%' />
		</button>
	</div>
)

interface SelectLinkProps {
	icon: ReactNode
	title: string
	onClick: () => void
}

/** Row that opens the options of one multi-select filter. */
const SelectLink = ({ icon, title, onClick }: SelectLinkProps) => (
	<button
		type='button'
		className='flex h-[27px] items-center justify-between'
		onClick={onClick}
	>
		{icon}
		<div className='ml-5 font-body text-base font-semibold text-natural50'>
			{title}
		</div>
		<div className='ml-auto flex size-6 px-2 py-1.5'>
			<FilterArrowRightIcon width='100%' height='100%' />
		</div>
	</button>
)

interface AllFiltersProps extends FilterFields {
	onSelectOpen: (key: SelectFilter['key']) => void
}

const AllFilters = ({
	selectFields,
	flagFields,
	onSelectOpen,
}: AllFiltersProps) => (
	<>
		<div className='mt-3 flex flex-col gap-9'>
			{selectFields.map(({ key, icon, title }) => (
				<SelectLink
					key={key}
					icon={icon}
					title={title}
					onClick={() => onSelectOpen(key)}
				/>
			))}
		</div>
		<div className='mt-11 flex flex-1 flex-col gap-9'>
			{flagFields.map(({ flag, label, isChecked, onChange }) => (
				<Checkbox
					key={flag}
					checked={isChecked}
					onChange={event => onChange(event.target.checked)}
					label={
						<div className='ml-5 font-body text-base font-semibold leading-[27px] text-natural50'>
							{label}
						</div>
					}
				/>
			))}
		</div>
	</>
)

interface Props extends FiltersConfig<string> {
	initialFilters: ListingsFilters
}

/** Full-screen filters for tablet and mobile. Resolves with the filters once applied. */
const ListingsFiltersModal = NiceModal.create((props: Props) => {
	const {
		selectFields,
		flagFields,
		openField,
		openSelect,
		closeSelect,
		applyFilters,
		close,
	} = useListingsFiltersModal(props)

	return (
		<Modal label='Filters'>
			<div className='flex min-h-full w-full flex-col bg-dark200'>
				<Header onBack={openField && closeSelect} onClose={close} />
				<div className='flex flex-1 flex-col overflow-auto px-6 pb-6'>
					{openField ? (
						<div className='mt-3 flex flex-1 flex-col gap-9'>
							<MultiSelectList
								isFullPage
								title={openField.title}
								value={openField.value}
								onChange={openField.onChange}
								options={openField.options}
								placeholder={openField.placeholder ?? 'Search status...'}
							/>
						</div>
					) : (
						<AllFilters
							selectFields={selectFields}
							flagFields={flagFields}
							onSelectOpen={openSelect}
						/>
					)}
					<Button className='px-0 py-3' onClick={applyFilters}>
						Apply
					</Button>
				</div>
			</div>
		</Modal>
	)
})

export default ListingsFiltersModal
