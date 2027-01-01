import { ComponentProps, ReactNode } from 'react'

import { CheckboxCheckedIcon } from 'assets/icons/mixed/CheckboxCheckedIcon'
import { CheckboxDisabledIcon } from 'assets/icons/mixed/CheckboxDisabledIcon'
import { cn } from 'utils/cn'
import { HIDDEN_INPUT_CLASS } from './controlStyles'

interface Props extends ComponentProps<'input'> {
	label?: ReactNode
}

export const Checkbox = ({
	label,
	checked,
	disabled,
	...inputProps
}: Props) => (
	<label
		className={cn('flex', disabled ? 'cursor-not-allowed' : 'cursor-pointer')}
	>
		<input
			{...inputProps}
			type='checkbox'
			checked={checked}
			disabled={disabled}
			className={HIDDEN_INPUT_CLASS}
		/>
		<span
			className={cn(
				'box-border flex h-5 w-5 items-center justify-center overflow-hidden rounded-md border-2 hover:border-primary200 hover:shadow-focus peer-focus-visible:shadow-focus',
				checked ? 'border-primary200 bg-primary100' : 'border-dark500 bg-dark300',
			)}
		>
			{disabled && <CheckboxDisabledIcon />}
			{checked && !disabled && <CheckboxCheckedIcon />}
		</span>
		{label}
	</label>
)
