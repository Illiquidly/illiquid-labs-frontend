import React from 'react'
import { NotificationsBell } from '../notifications-bell'

import { Profile } from '../profile'

export default function DefaultActions() {
	return (
		<div className='flex gap-1.5 sm:gap-2'>
			<NotificationsBell />
			<Profile />
		</div>
	)
}
