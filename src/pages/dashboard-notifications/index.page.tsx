import React from 'react'

import { LayoutContainer, Page } from 'components/layout'
import { Notifications } from 'components/shared'

export default function Dashboard() {

	return (
		<Page title={"Illiquid Labs | NFT Infrastructure"}>
			<LayoutContainer>
				<div className='flex py-12'>
					<Notifications fullWidth />
				</div>
			</LayoutContainer>
		</Page>
	)
}
