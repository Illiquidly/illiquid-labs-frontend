import React from 'react'
import AirdropperImg from 'assets/images/AirdropperImg'
import MultisenderImg from 'assets/images/MultisenderImg'
import {
	CardSubtitle,
	SendingCard,
	SendTransactionsTable,
	Title,
} from 'components/send-transactions'
import * as ROUTES from 'constants/routes'
import { SEND_TYPE } from 'constants/sendTypes'
import { LinkButton } from 'components/link'
import { LayoutContainer, Page } from 'components/layout'

export default function SendTransactions() {
	return (
		<Page title={'Illiquid Labs | NFT Infrastructure'}>
			<LayoutContainer>
				<div className='mt-3 sm:mt-8'>
					<Title>{'Start Sending'}</Title>
				</div>
				<div className='mt-2 flex flex-col gap-4 sm:gap-6 md:flex-row'>
					<SendingCard>
						<MultisenderImg width={263} height={182} />
						<div className='mt-2'>
							<Title>{'NFT Multisender'}</Title>
						</div>
						<div className='mt-2'>
							<CardSubtitle>
								{
									'Send many NFTs to one or more wallet addresses. Get started by clicking below.'
								}
							</CardSubtitle>
						</div>
						<div className='mt-4 flex w-32'>
							<LinkButton
								href={`${ROUTES.SEND}?type=${SEND_TYPE.MULTI_SEND_TYPE}`}
								fullWidth
								variant='gradient'
							>
								{'Multisend'}
							</LinkButton>
						</div>
					</SendingCard>
					<SendingCard>
						<AirdropperImg width={263} height={182} />
						<div className='mt-2'>
							<Title>{'NFT Airdropper'}</Title>
						</div>
						<div className='mt-2'>
							<CardSubtitle>
								{
									'Send many NFTs to many wallet addresses. Get started by clicking below.'
								}
							</CardSubtitle>
						</div>

						<div className='mt-4 flex w-32'>
							<LinkButton
								href={`${ROUTES.SEND}?type=${SEND_TYPE.AIRDROP_TYPE}`}
								fullWidth
								variant='gradient'
							>
								{'Airdrop'}
							</LinkButton>
						</div>
					</SendingCard>
				</div>
				<div className='mt-8 flex flex-col gap-3'>
					<Title>{'Previous Transactions'}</Title>
					<SendTransactionsTable />
				</div>
			</LayoutContainer>
		</Page>
	)
}
