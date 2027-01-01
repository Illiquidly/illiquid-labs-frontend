import { ArrowLeftIcon } from 'assets/icons/mixed'
import { useTranslation } from 'next-i18next/pages'

import NotFoundImg from 'assets/images/NotFoundImg'
import React from 'react'
import { Button } from 'components/ui'
import { useRouter } from 'next/router'

import * as ROUTES from 'constants/routes'

export const NoLongerExist = () => {
	const { t } = useTranslation(['common', 'trade-listings'])

	const router = useRouter()

	return (
		<>
			<div className='flex justify-start py-[22px]'>
				<Button
					onClick={() => router.push(ROUTES.TRADE_LISTINGS)}
					className='h-10 p-[13px]'
					variant='secondary'
					startIcon={<ArrowLeftIcon />}
				>
					{t('trade-listings:back-to-listings')}
				</Button>
			</div>
			<div className='flex justify-center mt-12'>
				<NotFoundImg />
			</div>
			<div className='flex pb-24 pt-[22px] items-center justify-center'>
				<div className="flex font-['Inter'] not-italic font-bold text-center text-[30px] leading-9 sm:text-[50px] sm:leading-[66px]">
					{t('trade-listings:not-found-text')}
					<br />
					{t('trade-listings:no-longer-exists')}
				</div>
			</div>
		</>
	)
}

export default NoLongerExist
