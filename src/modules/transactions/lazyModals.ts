import { lazyModal } from 'components/dialogs/lazyModal'
import { TxReceipt } from './types'

export const TxBroadcastingModal = lazyModal<TxReceipt>()(
	() => import('./progress/TxBroadcastingModal'),
)
