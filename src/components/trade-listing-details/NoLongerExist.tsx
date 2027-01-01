import { ArrowLeftIcon } from 'assets/icons/mixed'

import NotFoundImg from 'assets/images/NotFoundImg'
import React from 'react'
import { Button } from 'components/ui'
import { useRouter } from 'next/router'

import * as ROUTES from 'constants/routes'

export const NoLongerExist = () => {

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
					{"Back to Listings"}
				</Button>
			</div>
			<div className='flex justify-center mt-12'>
				<NotFoundImg />
			</div>
			<div className='flex pb-24 pt-[22px] items-center justify-center'>
				<div className="flex font-['Inter'] not-italic font-bold text-center text-[30px] leading-9 sm:text-[50px] sm:leading-[66px]">
					{"Oops! Looks like this listing"}
					<br />
					{"no longer exists"}
				</div>
			</div>
		</>
	)
}

export default NoLongerExist
