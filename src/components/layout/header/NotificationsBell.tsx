import dynamic from 'next/dynamic'

import { NotificationOutlineIcon } from 'assets/icons/20ptOutline/NotificationOutlineIcon'
import { Button } from 'components/ui/button/Button'
import { HeaderPopup } from './HeaderPopup'
import { usePopup } from './hooks/usePopup'

const Notifications = dynamic(() =>
	import('modules/notifications/Notifications').then(
		module => module.Notifications,
	),
)

export const NotificationsBell = () => {
	const { isOpen, toggle, close } = usePopup()

	return (
		<div className='relative'>
			<Button
				aria-label='Notifications'
				aria-expanded={isOpen}
				onClick={toggle}
				variant='secondary'
				className='!p-2.5'
			>
				<NotificationOutlineIcon />
			</Button>
			{isOpen && (
				<HeaderPopup className='sm:w-[341px]' onClose={close}>
					<Notifications onOpen={close} />
				</HeaderPopup>
			)}
		</div>
	)
}
