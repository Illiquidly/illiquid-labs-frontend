import { FieldValues } from 'react-hook-form'

import { FormModalProps } from './FormModal'
import { FormModal } from './lazyModals'
import { openModal } from './openModal'

interface Options<Values extends FieldValues> extends FormModalProps {
	defaultValues: Values
}

/** `openModal` for a form. A lazy dialog can't be generic, so this types the values it resolves with. */
export const openFormModal = <Values extends FieldValues>(
	options: Options<Values>,
) => openModal(FormModal, options) as Promise<Values>
