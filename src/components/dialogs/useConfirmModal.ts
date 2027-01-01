import { useRouter } from 'next/navigation'
import { FormEvent, useState } from 'react'

import { useSubmitModal } from './useSubmitModal'

/** State of the confirm dialog. With `needsConfirmation` it can only be submitted after confirming. */
export const useConfirmModal = (needsConfirmation: boolean) => {
	const router = useRouter()
	const { submit, close } = useSubmitModal<string>()
	const [comment, setComment] = useState('')
	const [isConfirmed, setIsConfirmed] = useState(!needsConfirmation)

	const handleSubmit = (event: FormEvent) => {
		event.preventDefault()
		submit(comment)
	}

	const leaveTo = (href: string) => {
		router.push(href)
		close()
	}

	return {
		comment,
		setComment,
		isConfirmed,
		confirm: () => setIsConfirmed(true),
		handleSubmit,
		leaveTo,
		close,
	}
}
