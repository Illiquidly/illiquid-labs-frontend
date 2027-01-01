import {
	FieldContainer,
	FieldError,
	FieldLabel,
} from 'components/form/components'
import { DatePicker, DatePickerProps } from 'components/ui'

import { withForwardRef } from 'hoc'
import React from 'react'
import { DateTimePickerHandle as DatePickerRef } from 'react-flatpickr'

export interface DatePickerFieldProps extends DatePickerProps {
	error?: boolean
	fieldError?: string
	iconLeft?: React.ReactNode
	label: string
}

const DatePickerField = ({ fieldError, forwardedRef, label, ...props }) => {
	const inputRef = React.useRef<DatePickerRef | null>(null)

	React.useImperativeHandle(
		forwardedRef,
		() => inputRef.current as DatePickerRef,
	)

	return (
		<FieldContainer>
			<FieldLabel htmlFor={props.name}>{label}</FieldLabel>
			<div className='flex h-control'>
				<DatePicker ref={inputRef} {...props} />
			</div>
			<FieldError>{fieldError || null}</FieldError>
		</FieldContainer>
	)
}

export default withForwardRef<DatePickerRef, DatePickerFieldProps>(
	DatePickerField,
)
