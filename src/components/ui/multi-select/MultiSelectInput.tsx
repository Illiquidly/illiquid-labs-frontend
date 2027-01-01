import { MouseEventHandler } from 'react'

import { CheckboxCheckedIcon } from 'assets/icons/mixed/CheckboxCheckedIcon'
import { CloseIconSmall } from 'assets/icons/mixed/CloseIconSmall'
import {
	CONTROL_INPUT_CLASS,
	getControlClass,
} from 'components/ui/controlStyles'
import { DROPDOWN_LIST_CLASS } from 'components/ui/dropdown/constants'
import { DropdownOption } from 'components/ui/dropdown/DropdownOption'
import { FilterOption } from 'types/options'
import { cn } from 'utils/cn'
import { isSelected, toggleOption } from './selection'
import { useMultiSelectInput } from './useMultiSelectInput'

interface CloseButtonProps {
	onClick: MouseEventHandler
}

const CloseButton = ({ onClick }: CloseButtonProps) => (
	<button
		type='button'
		aria-label='Close options'
		className='flex min-h-5 min-w-5 items-center justify-center rounded-full bg-dark300 hover:opacity-80'
		onClick={onClick}
	>
		<CloseIconSmall />
	</button>
)

interface CheckableOptionProps {
	label: string
	isChecked: boolean
	onToggle: () => void
}

const CheckableOption = ({
	label,
	isChecked,
	onToggle,
}: CheckableOptionProps) => (
	<DropdownOption
		isSelected={isChecked}
		className='flex items-center justify-between'
		onSelect={onToggle}
	>
		{label}
		{isChecked && (
			<div className='flex h-5 w-5 items-center justify-center rounded-full bg-[#2688eb]'>
				<CheckboxCheckedIcon width='9.17px' height='6.25px' />
			</div>
		)}
	</DropdownOption>
)

interface Props {
	id?: string
	value: FilterOption[]
	onChange: (selected: FilterOption[]) => void
	onBlur?: () => void
	options: FilterOption[]
	placeholder?: string
	dropdownTitle?: string
	hasError?: boolean
}

/** Search input that opens a list of options to pick from. */
export const MultiSelectInput = ({
	id,
	value,
	onChange,
	onBlur,
	options,
	placeholder,
	dropdownTitle,
	hasError,
}: Props) => {
	const {
		isOpen,
		open,
		search,
		foundOptions,
		handleSearch,
		handleClose,
		handleKeyDown,
		containerRef,
		setControl,
		setTrigger,
		setDropdown,
		dropdownStyle,
	} = useMultiSelectInput(options)

	return (
		<div ref={containerRef} onKeyDown={handleKeyDown} className='flex-1'>
			<div
				ref={setControl}
				onClick={open}
				className={cn(getControlClass({ hasError }), 'h-control py-2.5')}
			>
				<input
					ref={setTrigger}
					id={id}
					placeholder={placeholder}
					value={search}
					onChange={handleSearch}
					onBlur={onBlur}
					aria-invalid={hasError}
					className={CONTROL_INPUT_CLASS}
				/>
				{isOpen && <CloseButton onClick={handleClose} />}
			</div>

			{isOpen && (
				<div
					ref={setDropdown}
					style={dropdownStyle}
					className={DROPDOWN_LIST_CLASS}
				>
					{dropdownTitle && (
						<div className='px-3 pb-2 pt-4.5 text-white/50'>{dropdownTitle}</div>
					)}
					{foundOptions.map(option => (
						<CheckableOption
							key={option.value}
							label={option.label}
							isChecked={isSelected(value, option)}
							onToggle={() => onChange(toggleOption(value, option))}
						/>
					))}
				</div>
			)}
		</div>
	)
}
