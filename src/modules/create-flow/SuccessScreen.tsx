import Image from 'next/image'
import { useState } from 'react'

import { CopyIcon } from 'assets/icons/action/CopyIcon'
import { TwitterIcon } from 'assets/icons/mixed/TwitterIcon'
import listingSuccessImage from 'assets/images/listing-success.webp'
import { Button } from 'components/ui/button/Button'
import { LinkButton } from 'components/ui/LinkButton'
import { getShareUrl } from 'utils/js/getShareUrl'
import { FlowResult, FlowSuccess } from './types'

const CARD_CLASS =
	'flex flex-col rounded-modal border border-dark500 bg-dark300 shadow-small'

interface CongratulationsProps {
	success: FlowSuccess
	listingUrl: string
	onRestart: () => void
}

const Congratulations = ({
	success: { message, restartLabel, listing },
	listingUrl,
	onRestart,
}: CongratulationsProps) => (
	<div
		className={`${CARD_CLASS} items-center justify-center px-3 pb-8 pt-4 sm:pb-10 sm:pt-6 lg:min-h-[393px]`}
	>
		<Image
			src={listingSuccessImage}
			width={192}
			height={210}
			alt=''
			className='h-[210px] w-[192px] object-contain'
		/>
		<h2 className='m-0 my-5 pb-2 text-center text-xl font-semibold leading-8 text-gray1000'>
			Congratulations!
		</h2>
		<p className='m-0 max-w-[314px] pb-4 text-center text-sm leading-5 text-gray700'>
			{message}
		</p>
		<div className='flex justify-center gap-3'>
			<Button onClick={onRestart}>{restartLabel}</Button>
			{listing && (
				<LinkButton
					href={getShareUrl(listing.shareText, listingUrl)}
					target='_blank'
					variant='dark'
				>
					<div className='pr-2'>
						<TwitterIcon fill='#F9FAFB' />
					</div>
					Tweet
				</LinkButton>
			)}
		</div>
	</div>
)

interface CopyUrlProps {
	label: string
	url: string
}

/** Read-only URL with a button that copies it. */
const CopyUrl = ({ label, url }: CopyUrlProps) => {
	const [isCopied, setIsCopied] = useState(false)

	const handleCopy = async () => {
		await navigator.clipboard.writeText(url)
		setIsCopied(true)
	}

	return (
		<div>
			<p className='m-0 pb-3 text-base font-semibold leading-6 text-gray800'>
				{label}
			</p>
			<div className='flex rounded-md bg-dark100 px-3 text-gray800'>
				<span className='grow break-all py-2 text-base font-bold leading-6'>
					{url}
				</span>
				<button
					type='button'
					data-copyText={isCopied ? 'copied' : 'copy'}
					className='relative cursor-pointer px-2.5 transition-all duration-200 ease-in hover:bg-dark200 hover:after:absolute hover:after:bottom-[-20px] hover:after:left-1/2 hover:after:-translate-x-1/2 hover:after:text-xs hover:after:text-white hover:after:opacity-70 hover:after:content-[attr(data-copyText)] active:bg-dark300'
					onMouseLeave={() => setIsCopied(false)}
					onClick={handleCopy}
				>
					<CopyIcon />
				</button>
			</div>
		</div>
	)
}

interface Props {
	success: FlowSuccess
	result: FlowResult
	onRestart: () => void
}

/** Replaces the last step once the transaction is in a block. */
export const SuccessScreen = ({
	success,
	result: { transactionUrl, listingPath = '' },
	onRestart,
}: Props) => {
	const listingUrl = `${window.location.origin}${listingPath}`

	return (
		<div className='flex flex-col gap-4'>
			<Congratulations
				success={success}
				listingUrl={listingUrl}
				onRestart={onRestart}
			/>
			<div
				className={`${CARD_CLASS} gap-9 px-4 pb-7 pt-4 sm:px-6 sm:pb-9 sm:pt-6`}
			>
				{success.listing && (
					<CopyUrl label={success.listing.label} url={listingUrl} />
				)}
				<CopyUrl label='Transaction ID' url={transactionUrl} />
			</div>
		</div>
	)
}
