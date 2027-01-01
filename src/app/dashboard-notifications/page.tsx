import type { Metadata } from 'next'

import { LayoutContainer } from 'components/layout/LayoutContainer'
import { Notifications } from 'modules/notifications/Notifications'

export const metadata: Metadata = { title: 'Notifications' }

const Page = () => (
	<LayoutContainer>
		<div className='flex py-12'>
			<Notifications isFullPage />
		</div>
	</LayoutContainer>
)

export default Page
