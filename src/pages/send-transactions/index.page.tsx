import Image from 'next/image'
import airdropperImage from 'assets/images/airdropper.webp'
import multisenderImage from 'assets/images/multisender.webp'
import { SendTransactionsTable } from 'components/send-transactions'
import * as ROUTES from 'constants/routes'
import { SEND_TYPE } from 'constants/sendTypes'
import { LinkButton } from 'components/link'
import { LayoutContainer, Page } from 'components/layout'

export default function SendTransactions() {
	return (
		<Page title='Illiquid Labs | NFT Infrastructure'>
			<LayoutContainer>
				<div className='mt-3 sm:mt-8'>
					<div className='font-body font-semibold text-2xl leading-7 tracking-[-0.02em] text-gray1000'>
						Start Sending
					</div>
				</div>
				<div className='mt-2 flex flex-col gap-4 sm:gap-6 md:flex-row'>
					<div className='flex flex-1 flex-col bg-dark200 border border-solid border-dark500 shadow-small rounded-modal items-center justify-center text-center min-h-[412px] px-3 sm:px-6 md:px-16'>
						<Image
							src={multisenderImage}
							width={263}
							height={182}
							alt=''
							className='h-[182px] w-[263px] object-contain'
						/>
						<div className='mt-2'>
							<div className='font-body font-semibold text-2xl leading-7 tracking-[-0.02em] text-gray1000'>
								NFT Multisender
							</div>
						</div>
						<div className='mt-2'>
							<div className='font-body font-normal text-sm leading-5 text-gray700'>
								Send many NFTs to one or more wallet addresses. Get started by clicking
								below.
							</div>
						</div>
						<div className='mt-4 flex w-32'>
							<LinkButton
								href={`${ROUTES.SEND}?type=${SEND_TYPE.MULTI_SEND_TYPE}`}
								fullWidth
								variant='gradient'
							>
								Multisend
							</LinkButton>
						</div>
					</div>
					<div className='flex flex-1 flex-col bg-dark200 border border-solid border-dark500 shadow-small rounded-modal items-center justify-center text-center min-h-[412px] px-3 sm:px-6 md:px-16'>
						<Image
							src={airdropperImage}
							width={263}
							height={182}
							alt=''
							className='h-[182px] w-[263px] object-contain'
						/>
						<div className='mt-2'>
							<div className='font-body font-semibold text-2xl leading-7 tracking-[-0.02em] text-gray1000'>
								NFT Airdropper
							</div>
						</div>
						<div className='mt-2'>
							<div className='font-body font-normal text-sm leading-5 text-gray700'>
								Send many NFTs to many wallet addresses. Get started by clicking below.
							</div>
						</div>

						<div className='mt-4 flex w-32'>
							<LinkButton
								href={`${ROUTES.SEND}?type=${SEND_TYPE.AIRDROP_TYPE}`}
								fullWidth
								variant='gradient'
							>
								Airdrop
							</LinkButton>
						</div>
					</div>
				</div>
				<div className='mt-8 flex flex-col gap-3'>
					<div className='font-body font-semibold text-2xl leading-7 tracking-[-0.02em] text-gray1000'>
						Previous Transactions
					</div>
					<SendTransactionsTable />
				</div>
			</LayoutContainer>
		</Page>
	)
}
