import React from 'react'
import { useTranslation } from 'next-i18next/pages'
import NotFoundImg from 'assets/images/NotFoundImg'

export default function PageNotFound() {
	const { t } = useTranslation()

	return (
		<div className='flex min-h-screen flex-col items-center justify-start pt-12 lg:justify-center lg:pt-0'>
			<div className='flex sm:min-h-[421.2px] sm:min-w-[601.2px]'>
				<NotFoundImg />
			</div>
			<div className="text-center font-['Inter'] text-[30px] font-bold not-italic leading-9 sm:text-[50px] sm:leading-[66px]">
				{t('common:page-not-found-text')}
			</div>
		</div>
	)
}
