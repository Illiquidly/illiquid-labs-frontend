import { CopyIcon } from 'assets/icons/action'
import { useTranslation } from 'next-i18next/pages'
import { useState } from 'react'

type CopyFieldProps = {
	data: string
}

export const CopyField = ({ data }: CopyFieldProps) => {
	const { t } = useTranslation('common')
	const [copyText, setCopyText] = useState(t('common:copy'))
	return (
		<div className='flex rounded-md bg-dark100 px-3 text-gray800'>
			<span className='grow break-all py-2 text-base font-bold leading-6'>
				{data}
			</span>
			<button
				type='button'
				data-copyText={copyText}
				className='relative cursor-pointer px-2.5 transition-all duration-200 ease-in hover:bg-dark200 hover:after:absolute hover:after:bottom-[-20px] hover:after:left-1/2 hover:after:-translate-x-1/2 hover:after:text-xs hover:after:text-white hover:after:opacity-70 hover:after:content-[attr(data-copyText)] active:bg-dark300'
				onMouseLeave={() => setCopyText(t('common:copy'))}
				onClick={() => {
					navigator.clipboard
						.writeText(data)
						.then(() => setCopyText(t('common:copied')))
				}}
			>
				<CopyIcon />
			</button>
		</div>
	)
}
