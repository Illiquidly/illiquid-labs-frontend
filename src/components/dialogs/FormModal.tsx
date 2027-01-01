import NiceModal from '@ebay/nice-modal-react'
import { ReactNode } from 'react'
import { FieldValues, FormProvider } from 'react-hook-form'
import { AnyObjectSchema } from 'yup'

import { Button } from 'components/ui/button/Button'
import { DialogFrame } from './DialogFrame'
import { useFormModal } from './useFormModal'

export interface FormModalProps {
	title: string
	/** Name for screen readers. Only needed when it can't be the title. */
	label?: string
	schema: AnyObjectSchema
	defaultValues: FieldValues
	/** Fields of the form. */
	children: ReactNode
	cancelLabel?: string
	submitLabel: string
	/** Without it an invalid form can be submitted, which shows what is wrong. */
	disableUntilValid?: boolean
}

/** Dialog with a form. Open it with `openFormModal`, which types the values. */
const FormModal = NiceModal.create(
	({
		title,
		label,
		schema,
		defaultValues,
		children,
		cancelLabel,
		submitLabel,
		disableUntilValid = false,
	}: FormModalProps) => {
		const { formMethods, handleSubmit, close } = useFormModal(
			schema,
			defaultValues,
		)

		return (
			<DialogFrame title={title} label={label} disableDismissOnOutsideClick>
				<FormProvider {...formMethods}>
					{/* Without `noValidate` the date input's `min` blocks listings that end sooner. */}
					<form noValidate className='flex flex-col' onSubmit={handleSubmit}>
						{children}
						<div className='mt-6 flex h-10 justify-between gap-3'>
							{cancelLabel && (
								<Button variant='secondary' fullWidth onClick={close}>
									{cancelLabel}
								</Button>
							)}
							<Button
								variant='gradient'
								fullWidth
								disabled={disableUntilValid && !formMethods.formState.isValid}
								type='submit'
							>
								{submitLabel}
							</Button>
						</div>
					</form>
				</FormProvider>
			</DialogFrame>
		)
	},
)

export default FormModal
