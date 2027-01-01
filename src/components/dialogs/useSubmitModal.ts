import { useModal } from '@ebay/nice-modal-react'

/** Closes the surrounding dialog: `submit` resolves `openModal`, `close` leaves it pending. */
export const useSubmitModal = <Result = void>() => {
	const modal = useModal()

	const submit = (result: Result) => {
		modal.resolve(result)
		modal.remove()
	}

	return { submit, close: modal.remove }
}
