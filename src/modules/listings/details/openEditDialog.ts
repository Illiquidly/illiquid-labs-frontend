import { ReactNode } from 'react'
import { FieldValues } from 'react-hook-form'
import { AnyObjectSchema } from 'yup'

import { openFormModal } from 'components/dialogs/openFormModal'

interface Options<Values extends FieldValues> {
	schema: AnyObjectSchema
	defaultValues: Values
	/** Fields of the listing, the same ones as in its create flow. */
	children: ReactNode
}

/** Edits a listing. Resolves with the new values. */
export const openEditDialog = <Values extends FieldValues>({
	schema,
	defaultValues,
	children,
}: Options<Values>) =>
	openFormModal({
		title: 'Edit listing',
		schema,
		defaultValues,
		children,
		cancelLabel: 'Discard Changes',
		submitLabel: 'Update Listing',
	})
