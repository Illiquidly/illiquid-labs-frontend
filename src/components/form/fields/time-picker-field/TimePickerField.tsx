import { HelpOutline14 } from 'assets/icons/mixed'
import {
	FieldContainer,
	FieldError,
	FieldLabel,
} from 'components/form/components'
import { Tooltip } from 'components/ui'
import TimePicker, {
	TimePickerProps,
} from 'components/ui/time-picker/TimePicker'
import { withForwardRef } from 'hoc'
import React from 'react'
import { DateTimePickerHandle as TimePickerRef } from 'react-flatpickr'

export interface TimePickerFieldProps extends TimePickerProps {
	error?: boolean
	fieldError?: string
	iconLeft?: React.ReactNode
	forwardedRef?: React.Ref<TimePickerRef>
	label: string
	help?: string
}

const TimePickerField = ({
	fieldError,
	forwardedRef,
	label,
	help,
	...props
}: TimePickerFieldProps) => {
	const inputRef = React.useRef<TimePickerRef | null>(null)

	React.useImperativeHandle(
		forwardedRef,
		() => inputRef.current as TimePickerRef,
	)

	return (
		<FieldContainer>
			<FieldLabel htmlFor={props.name}>
				<div className='flex gap-1.5 items-center'>
					<div>{label}</div>
					<Tooltip overlay={<div>{help}</div>}>
						<div className='flex cursor-pointer'>
							<HelpOutline14 />
						</div>
					</Tooltip>
				</div>
			</FieldLabel>
			<div className='flex h-control'>
				<TimePicker ref={inputRef} {...props} />
			</div>
			<FieldError>{fieldError || null}</FieldError>
		</FieldContainer>
	)
}

export default withForwardRef<TimePickerRef, TimePickerFieldProps>(
	TimePickerField,
)
