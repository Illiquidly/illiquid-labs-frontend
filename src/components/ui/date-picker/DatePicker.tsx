import 'flatpickr/dist/flatpickr.min.css'
import React from 'react'
import Flatpickr, {
	DateTimePickerHandle,
	DateTimePickerProps,
} from 'react-flatpickr'

import { AlertCircleIcon } from 'assets/icons/16pt'
import { CalendarIcon } from 'assets/icons/mixed'
import { DateOption } from 'flatpickr/dist/types/options'
import { cn } from 'utils/cn'

export interface DatePickerProps extends Omit<DateTimePickerProps, 'ref'> {
	disabled?: boolean
	error?: boolean
	fieldError?: string
	iconLeft?: React.ReactNode
	minDate?: DateOption
	maxDate?: DateOption
}

const pickerContainerClass = (error?: boolean, disabled?: boolean) =>
	cn(
		'min-h-[42px] inline-flex items-center relative w-full border-[1.5px] px-[14px] bg-dark400 rounded-button',
		error ? 'border-error100' : 'border-dark500',
		disabled && 'cursor-not-allowed border-[1.5px] border-dark500',
		'hover:m-0 hover:outline-none hover:cursor-pointer',
		error ? 'hover:border-error100' : 'hover:border-primary100',
		'focus:outline-0 focus-within:shadow-[0px_1px_2px_rgba(16,24,40,0.05),0px_0px_0px_4px_rgba(63,138,224,0.18)] focus-within:outline-0',
		error
			? 'focus:border-error100 focus-within:border-error100'
			: 'focus:border-primary100 focus-within:border-primary100',
		'active:outline-none active:m-0 active:shadow-[rgba(0,0,0,0.8)_0_1px]',
		error ? 'active:border-error100' : 'active:border-primary100'
	)

export const DatePicker = React.forwardRef<
	DateTimePickerHandle | null,
	DatePickerProps
>((props, ref) => {
		const { iconLeft, minDate, maxDate, ...rest } = props
		const inputRef = React.useRef<DateTimePickerHandle | null>(null)

		const handleClick = () => inputRef?.current?.flatpickr?.open()

		React.useImperativeHandle(
			ref,
			() => inputRef.current as DateTimePickerHandle
		)

		return (
			<div
				className={pickerContainerClass(props.error, props.disabled)}
				onClick={handleClick}
			>
				{iconLeft ? <div className='flex pr-2'>{iconLeft}</div> : null}
				<Flatpickr
					{...rest}
					ref={inputRef}
					disabled={props.disabled}
					className="flex-1 font-[Inter] not-italic font-medium text-sm py-[10px] bg-dark400 border-0 text-natural50 placeholder:text-gray600 placeholder:opacity-100 disabled:cursor-not-allowed focus:outline-none"
					options={{
						altFormat: 'd/m/Y',
						altInput: true,
						minDate,
						maxDate,
						disableMobile: true,
					}}
				/>
				{props.error ? (
					<AlertCircleIcon />
				) : (
					<CalendarIcon width='15px' height='15px' />
				)}
			</div>
		)
	}
)

export default DatePicker
