'use client'

import Image, { StaticImageData } from 'next/image'

import airdropperImage from 'assets/images/airdropper.webp'
import multisenderImage from 'assets/images/multisender.webp'
import { LayoutContainer } from 'components/layout/LayoutContainer'
import { LinkButton } from 'components/ui/LinkButton'
import { SEND } from 'constants/routes'
import { SEND_TYPE } from 'modules/transfers/sendTypes'
import { SendTransactionsTable } from './SendTransactionsTable'

const TITLE_CLASS =
	'm-0 text-2xl font-semibold leading-7 tracking-[-0.02em] text-gray1000'

interface SendTool {
	title: string
	description: string
	picture: StaticImageData
	action: string
	sendType: SEND_TYPE
}

const TOOLS: SendTool[] = [
	{
		title: 'NFT Multisender',
		description:
			'Send many NFTs to one or more wallet addresses. Get started by clicking below.',
		picture: multisenderImage,
		action: 'Multisend',
		sendType: SEND_TYPE.MULTISEND,
	},
	{
		title: 'NFT Airdropper',
		description:
			'Send many NFTs to many wallet addresses. Get started by clicking below.',
		picture: airdropperImage,
		action: 'Airdrop',
		sendType: SEND_TYPE.AIRDROP,
	},
]

interface ToolCardProps {
	tool: SendTool
}

const ToolCard = ({
	tool: { title, description, picture, action, sendType },
}: ToolCardProps) => (
	<div className='flex min-h-[412px] flex-1 flex-col items-center justify-center rounded-modal border border-dark500 bg-dark200 px-3 text-center shadow-small sm:px-6 md:px-16'>
		<Image
			src={picture}
			width={263}
			height={182}
			alt=''
			priority
			className='h-[182px] w-[263px] object-contain'
		/>
		<h2 className={`${TITLE_CLASS} mt-2`}>{title}</h2>
		<p className='m-0 mt-2 text-sm leading-5 text-gray700'>{description}</p>
		<div className='mt-4 flex w-32'>
			<LinkButton href={`${SEND}?type=${sendType}`} fullWidth variant='gradient'>
				{action}
			</LinkButton>
		</div>
	</div>
)

export const SendTransactionsView = () => (
	<LayoutContainer>
		<h1 className={`${TITLE_CLASS} mt-3 sm:mt-8`}>Start Sending</h1>
		<div className='mt-2 flex flex-col gap-4 sm:gap-6 md:flex-row'>
			{TOOLS.map(tool => (
				<ToolCard key={tool.sendType} tool={tool} />
			))}
		</div>
		<div className='mt-8 flex flex-col gap-3'>
			<h2 className={TITLE_CLASS}>Previous Transactions</h2>
			<SendTransactionsTable />
		</div>
	</LayoutContainer>
)
