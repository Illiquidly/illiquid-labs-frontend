import { lazyModal } from 'components/dialogs/lazyModal'
import { ListingsFilters } from 'modules/listings/types'

export const ListingsFiltersModal = lazyModal<ListingsFilters>()(
	() => import('./ListingsFiltersModal'),
)
