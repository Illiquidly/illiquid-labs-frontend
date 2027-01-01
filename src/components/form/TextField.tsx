import { ReactNode } from 'react'
import { useFormContext } from 'react-hook-form'

import { TextInput } from 'components/ui/TextInput'
import { FormField } from './FormField'
import { FieldProps } from './types'
import { useFieldError } from './useFieldError'

interface Props extends FieldProps {
	iconLeft?: ReactNode
	iconRight?: ReactNode
}

export const TextField = ({
	name,
	label,
	placeholder,
	iconLeft,
	iconRight,
}: Props) => {
	const { register } = useFormContext()
	const error = useFieldError(name)

	return (
		<FormField id={name} label={label} error={error}>
			<TextInput
				id={name}
				placeholder={placeholder}
				iconLeft={iconLeft}
				iconRight={iconRight}
				hasError={Boolean(error)}
				{...register(name)}
			/>
		</FormField>
	)
}
