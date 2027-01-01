import { useTranslation } from 'next-i18next/pages'
import React from 'react'

import { makeStaticPaths, makeStaticProps } from 'lib/getStatic'
import { LayoutContainer, Page } from 'components/layout'
import { Notifications } from 'components/shared'

const getStaticProps = makeStaticProps(['common', 'dashboard'])
const getStaticPaths = makeStaticPaths()
export { getStaticPaths, getStaticProps }

export default function Dashboard() {
	const { t } = useTranslation(['common', 'dashboard'])

	return (
		<Page title={t('common:title')}>
			<LayoutContainer>
				<div className='flex py-12'>
					<Notifications fullWidth />
				</div>
			</LayoutContainer>
		</Page>
	)
}
