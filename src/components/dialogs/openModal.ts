import NiceModal from '@ebay/nice-modal-react'

import { LazyModal } from './lazyModal'

/** Props can only be left out when none of them is required. */
type ModalArguments<Props> = object extends Props
	? [props?: Props]
	: [props: Props]

/** Opens a dialog. Resolves with its result when submitted, and stays pending when closed. */
export const openModal = <Props extends object, Result>(
	modal: LazyModal<Props, Result>,
	...[props]: ModalArguments<Props>
): Promise<Result> =>
	NiceModal.show(modal, props as Parameters<typeof modal>[0])
