import { ReactNode } from 'react'

import { cn } from 'utils/cn'
import { HIDDEN_INPUT_CLASS } from './controlStyles'

const CLASS_BY_VARIANT = {
	card: {
		option:
			'm-px flex flex-1 items-center justify-start gap-2 overflow-hidden rounded-button border border-dark500 px-3 py-3 font-medium shadow-small hover:m-0 hover:border-2 hover:border-primary100 hover:shadow-focus max-sm:gap-3 peer-focus-visible:border-primary100',
		selected: 'bg-primary600',
		unselected: 'bg-dark100 hover:bg-[#011d2c]',
	},
	tab: {
		option:
			'flex flex-1 items-center justify-center overflow-hidden rounded-button p-2 text-sm font-semibold leading-6 shadow-small peer-focus-visible:shadow-focus',
		selected: 'bg-[#013957] text-natural50',
		unselected: 'text-gray600',
	},
}

interface RadioButtonProps {
	isSelected: boolean
}

const RadioButton = ({ isSelected }: RadioButtonProps) => (
	<span
		className={cn(
			'box-border flex h-5 w-5 shrink-0 items-center justify-center rounded-card border-2 bg-dark300 hover:border-primary200 hover:shadow-focus',
			isSelected ? 'border-primary200' : 'border-dark500',
		)}
	>
		{isSelected && <span className='h-2 w-2 rounded-full bg-primary100' />}
	</span>
)

interface Props<Value extends string> {
	name: string
	value?: Value
	options: { value: Value; label: ReactNode }[]
	onChange: (value: Value) => void
	/** Cards have a radio button in front of the label, tabs only the label. */
	variant: keyof typeof CLASS_BY_VARIANT
}

/** Options to pick one of. Lays out nothing itself, so the parent can be a row or a column. */
export const RadioGroup = <Value extends string>({
	name,
	value: selectedValue,
	options,
	onChange,
	variant,
}: Props<Value>) => {
	const classes = CLASS_BY_VARIANT[variant]

	return options.map(({ value, label }) => {
		const isSelected = value === selectedValue

		return (
			<label key={value} className='inline-flex flex-1 cursor-pointer'>
				<input
					type='radio'
					name={name}
					value={value}
					checked={isSelected}
					onChange={() => onChange(value)}
					className={HIDDEN_INPUT_CLASS}
				/>
				<span
					className={cn(
						classes.option,
						isSelected ? classes.selected : classes.unselected,
					)}
				>
					{variant === 'card' && <RadioButton isSelected={isSelected} />}
					{label}
				</span>
			</label>
		)
	})
}
