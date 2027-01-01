import { useFormContext } from 'react-hook-form'

import { TextArea } from 'components/ui/TextArea'
import { FormField } from './FormField'
import { FieldProps } from './types'
import { useFieldError } from './useFieldError'

export const TextAreaField = ({ name, label, placeholder }: FieldProps) => {
	const { register } = useFormContext()
	const error = useFieldError(name)

	return (
		<FormField id={name} label={label} error={error}>
			<TextArea
				id={name}
				placeholder={placeholder}
				hasError={Boolean(error)}
				{...register(name)}
			/>
		</FormField>
	)
}
