import { useController } from 'react-hook-form'

import { DateTimePicker } from 'components/ui/date-time-picker/DateTimePicker'
import { FormField } from './FormField'
import { FieldProps } from './types'
import { useFieldError } from './useFieldError'

interface Props extends Omit<FieldProps, 'placeholder'> {
	mode: 'date' | 'time'
	help?: string
	minDate?: Date
}

export const DateTimeField = ({ name, label, help, mode, minDate }: Props) => {
	const { field } = useController({ name })
	const error = useFieldError(name)

	return (
		<FormField id={name} label={label} help={help} error={error}>
			<div className='flex h-control'>
				<DateTimePicker
					id={name}
					name={name}
					mode={mode}
					minDate={minDate}
					value={field.value}
					onChange={field.onChange}
					hasError={Boolean(error)}
				/>
			</div>
		</FormField>
	)
}
