import { useFormContext } from 'react-hook-form'

/** Validation message of a field in the surrounding form. */
export const useFieldError = (name: string) => {
	const { getFieldState, formState } = useFormContext()

	return getFieldState(name, formState).error?.message
}
