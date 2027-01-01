import { DROPDOWN_LIST_CLASS } from './constants'
import { Dropdown } from './Dropdown'
import { DropdownOption } from './DropdownOption'

interface Props<Value extends string> {
	value: Value
	onChange: (value: Value) => void
	options: { label: string; value: Value }[]
	/** Opens the list below this element instead of below the button. */
	anchor?: HTMLElement | null
}

export const Select = <Value extends string>({
	value: selectedValue,
	onChange,
	options,
	anchor,
}: Props<Value>) => (
	<Dropdown
		label={options.find(({ value }) => value === selectedValue)?.label}
		anchor={anchor}
		contentClassName={DROPDOWN_LIST_CLASS}
	>
		{close =>
			options.map(({ value, label }) => (
				<DropdownOption
					key={value}
					isSelected={value === selectedValue}
					className='block hover:bg-dark300'
					onSelect={() => {
						onChange(value)
						close()
					}}
				>
					{label}
				</DropdownOption>
			))
		}
	</Dropdown>
)
