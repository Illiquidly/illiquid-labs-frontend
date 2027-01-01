import { ComponentProps } from 'react'

import { AlertCircleIcon } from 'assets/icons/16pt/AlertCircleIcon'
import { cn } from 'utils/cn'
import { CONTROL_INPUT_CLASS, getControlClass } from './controlStyles'

interface Props extends ComponentProps<'textarea'> {
	hasError?: boolean
}

export const TextArea = ({ hasError, className, ...textAreaProps }: Props) => (
	<div
		className={cn(
			getControlClass({ hasError, isDisabled: textAreaProps.disabled }),
			'py-2.5',
		)}
	>
		<textarea
			{...textAreaProps}
			aria-invalid={hasError}
			className={cn(CONTROL_INPUT_CLASS, 'h-32 resize-none', className)}
		/>
		{hasError && <AlertCircleIcon />}
	</div>
)
