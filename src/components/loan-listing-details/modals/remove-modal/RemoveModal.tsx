import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { RemoveListingModal } from 'components/listing-modals/RemoveListingModal'

export interface RemoveModalProps {
	loanId: string | number
}

const RemoveModal = NiceModal.create(({ loanId }: RemoveModalProps) => {
	const modal = useModal()

	const onRemove = () => {
		modal.resolve({ loanId })
		modal.remove()
	}

	return (
		<RemoveListingModal
			translationNamespace='loan-listings'
			onRemove={onRemove}
		/>
	)
})

export default RemoveModal
