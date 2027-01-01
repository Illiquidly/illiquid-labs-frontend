import { ChangeEvent, ComponentProps } from 'react'

import { AlertCircleIcon } from 'assets/icons/16pt/AlertCircleIcon'
import { CalendarIcon } from 'assets/icons/mixed/CalendarIcon'
import { RecentOutlineIcon } from 'assets/icons/mixed/RecentOutlineIcon'
import {
	CONTROL_INPUT_CLASS,
	getControlClass,
} from 'components/ui/controlStyles'
import { cn } from 'utils/cn'
import {
	parseDayValue,
	parseTimeValue,
	toDayValue,
	toTimeValue,
} from './inputValues'

const ICON_SIZE = '15px'

const PICKER_BY_MODE = {
	date: {
		format: toDayValue,
		parse: parseDayValue,
		// Without a maximum, browsers accept years of more than four digits.
		max: '9999-12-31',
		icon: <CalendarIcon width={ICON_SIZE} height={ICON_SIZE} />,
	},
	time: {
		format: toTimeValue,
		parse: parseTimeValue,
		max: undefined,
		icon: <RecentOutlineIcon width={ICON_SIZE} height={ICON_SIZE} />,
	},
}

/** Lays the browser's own picker button, made invisible, over our icon. */
const PICKER_BUTTON_CLASS =
	'[&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-y-0 [&::-webkit-calendar-picker-indicator]:right-0 [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:w-11 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:p-0 [&::-webkit-calendar-picker-indicator]:opacity-0'

interface Props extends Omit<
	ComponentProps<'input'>,
	'type' | 'value' | 'defaultValue' | 'onChange' | 'min' | 'max'
> {
	/** Picks a calendar day or a time of day. */
	mode: keyof typeof PICKER_BY_MODE
	value?: Date
	/** Called without a date while the input is incomplete or before `minDate`. */
	onChange: (date?: Date) => void
	minDate?: Date
	hasError?: boolean
}

export const DateTimePicker = ({
	mode,
	value,
	onChange,
	minDate,
	hasError,
	className,
	...inputProps
}: Props) => {
	const { format, parse, max, icon } = PICKER_BY_MODE[mode]

	const handleChange = ({ target }: ChangeEvent<HTMLInputElement>) => {
		const isComplete = target.value !== '' && target.validity.valid

		onChange(isComplete ? parse(target.value) : undefined)
	}

	return (
		<div
			className={cn(getControlClass({ hasError }), 'min-h-control items-center')}
		>
			<input
				{...inputProps}
				type={mode}
				// Uncontrolled, because a rejected date has to stay visible while it is being typed.
				defaultValue={value && format(value)}
				min={minDate && format(minDate)}
				max={max}
				aria-invalid={hasError}
				onChange={handleChange}
				className={cn(
					CONTROL_INPUT_CLASS,
					'scheme-dark self-stretch',
					!value && '!text-gray600',
					PICKER_BUTTON_CLASS,
					className,
				)}
			/>
			{hasError ? <AlertCircleIcon /> : icon}
		</div>
	)
}
