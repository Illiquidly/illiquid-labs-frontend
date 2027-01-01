import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { RemoveListingModal } from 'components/listing-modals/RemoveListingModal'

export interface RemoveModalProps {
	raffleId: string | number
}

const RemoveModal = NiceModal.create(({ raffleId }: RemoveModalProps) => {
	const modal = useModal()

	const onRemove = () => {
		modal.resolve({ raffleId })
		modal.remove()
	}

	return (
		<RemoveListingModal
			translationNamespace='raffle-listings'
			onRemove={onRemove}
		/>
	)
})

export default RemoveModal
