import { lazyModal } from 'components/dialogs/lazyModal'

export const ViewUserProfileModal = lazyModal()(
	() => import('./ViewUserProfileModal'),
)
