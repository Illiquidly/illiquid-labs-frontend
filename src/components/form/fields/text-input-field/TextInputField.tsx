import React from 'react'
import { TextInput } from 'components/ui'
import {
	FieldContainer,
	FieldError,
	FieldLabel,
} from 'components/form/components'

export interface TextInputFieldProps
	extends React.InputHTMLAttributes<HTMLInputElement> {
	error?: boolean
	fieldError?: string
	iconLeft?: React.ReactNode
	iconRight?: React.ReactNode
	label?: string
}

const TextInputField = React.forwardRef<HTMLInputElement, TextInputFieldProps>(
	({ label, ...props }, ref) => {
		const inputRef = React.useRef<HTMLInputElement>(null)

		React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement)

		return (
			<FieldContainer>
				{label && <FieldLabel htmlFor={props.name}>{label}</FieldLabel>}
				<div className='flex h-control'>
					<TextInput ref={ref} {...props} />
				</div>
				<FieldError>{props.fieldError || null}</FieldError>
			</FieldContainer>
		)
	}
)

export default TextInputField
