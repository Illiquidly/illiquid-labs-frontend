import React from 'react'

import { NotificationOutlineIcon } from 'assets/icons/20ptOutline'
import { Notifications } from 'components/shared/notifications'
import { Button } from 'components/ui'
import { HEADER_HEIGHT } from 'constants/components'

export default function NotificationsBell() {
	const [expanded, setExpanded] = React.useState(false)

	return (
		<div className='relative'>
			<Button
				onClick={() => setExpanded(prevExpanded => !prevExpanded)}
				variant='secondary'
				className='!p-[10px]'
			>
				<NotificationOutlineIcon />
			</Button>
			{expanded && (
				<>
					<div
						className='fixed left-0 right-0 top-[var(--header-offset)] z-header-popup mx-4 w-auto sm:absolute sm:left-auto sm:right-auto sm:top-auto sm:mx-0 sm:mt-1 sm:w-[341px]'
						style={
							{
								'--header-offset': `calc(${HEADER_HEIGHT} - 8px)`,
							} as React.CSSProperties
						}
					>
						<Notifications />
					</div>
					<div
						onClick={() => setExpanded(false)}
						className='fixed inset-0 z-header-popup-bg'
					/>
				</>
			)}
		</div>
	)
}
