import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { RemoveListingModal } from 'components/listing-modals/RemoveListingModal'

export interface RemoveModalProps {
	tradeId: string | number
}

const RemoveModal = NiceModal.create(({ tradeId }: RemoveModalProps) => {
	const modal = useModal()

	const onRemove = () => {
		modal.resolve({ tradeId })
		modal.remove()
	}

	return (
		<RemoveListingModal
			translationNamespace='trade-listings'
			onRemove={onRemove}
		/>
	)
})

export default RemoveModal
