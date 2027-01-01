import { yupResolver } from '@hookform/resolvers/yup'
import { FieldValues, useForm } from 'react-hook-form'
import { AnyObjectSchema } from 'yup'

import { useSubmitModal } from './useSubmitModal'

/** Form of a dialog. Submitting resolves the dialog with the values. */
export const useFormModal = (
	schema: AnyObjectSchema,
	defaultValues: FieldValues,
) => {
	const { submit, close } = useSubmitModal<FieldValues>()
	const formMethods = useForm<FieldValues>({
		mode: 'all',
		resolver: yupResolver(schema),
		defaultValues,
	})

	return { formMethods, handleSubmit: formMethods.handleSubmit(submit), close }
}
