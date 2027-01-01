import { ComponentProps, ReactNode } from 'react'

import { AlertCircleIcon } from 'assets/icons/16pt/AlertCircleIcon'
import { cn } from 'utils/cn'
import { CONTROL_INPUT_CLASS, getControlClass } from './controlStyles'

interface Props extends ComponentProps<'input'> {
	hasError?: boolean
	iconLeft?: ReactNode
	iconRight?: ReactNode
}

export const TextInput = ({
	hasError,
	iconLeft,
	iconRight,
	className,
	...inputProps
}: Props) => (
	<div
		className={cn(
			getControlClass({ hasError, isDisabled: inputProps.disabled }),
			'min-h-control items-center py-2.5',
		)}
		onClick={event => event.currentTarget.querySelector('input')?.focus()}
	>
		{iconLeft && <div className='flex pr-2'>{iconLeft}</div>}
		<input
			{...inputProps}
			aria-invalid={hasError}
			className={cn(CONTROL_INPUT_CLASS, className)}
		/>
		{hasError ? <AlertCircleIcon /> : iconRight}
	</div>
)
