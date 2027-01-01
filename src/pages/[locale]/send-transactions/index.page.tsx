import React from 'react'
import { useTranslation } from 'next-i18next/pages'
import AirdropperImg from 'assets/images/AirdropperImg'
import MultisenderImg from 'assets/images/MultisenderImg'
import {
	CardSubtitle,
	SendingCard,
	SendTransactionsTable,
	Title,
} from 'components/send-transactions'
import { makeStaticPaths, makeStaticProps } from 'lib/getStatic'
import * as ROUTES from 'constants/routes'
import { SEND_TYPE } from 'constants/sendTypes'
import { LinkButton } from 'components/link'
import { LayoutContainer, Page } from 'components/layout'

const getStaticProps = makeStaticProps(['common', 'send-transactions'])
const getStaticPaths = makeStaticPaths()
export { getStaticPaths, getStaticProps }

export default function SendTransactions() {
	const { t } = useTranslation(['common', 'send-transactions'])

	return (
		<Page title={t('common:title')}>
			<LayoutContainer>
				<div className='mt-[14px] sm:mt-8'>
					<Title>{t('send-transactions:start-sending')}</Title>
				</div>
				<div className='mt-2 flex flex-col gap-4 sm:gap-6 md:flex-row'>
					<SendingCard>
						<MultisenderImg width={263} height={182} />
						<div className='mt-2'>
							<Title>{t('send-transactions:nft-multisender')}</Title>
						</div>
						<div className='mt-2'>
							<CardSubtitle>
								{t('send-transactions:nft-multisender-description')}
							</CardSubtitle>
						</div>
						<div className='mt-4 flex w-32'>
							<LinkButton
								href={`${ROUTES.SEND}?type=${SEND_TYPE.MULTI_SEND_TYPE}`}
								fullWidth
								variant='gradient'
							>
								{t('send-transactions:multisend')}
							</LinkButton>
						</div>
					</SendingCard>
					<SendingCard>
						<AirdropperImg width={263} height={182} />
						<div className='mt-2'>
							<Title>{t('send-transactions:nft-airdropper')}</Title>
						</div>
						<div className='mt-2'>
							<CardSubtitle>
								{t('send-transactions:nft-airdropper-description')}
							</CardSubtitle>
						</div>

						<div className='mt-4 flex w-32'>
							<LinkButton
								href={`${ROUTES.SEND}?type=${SEND_TYPE.AIRDROP_TYPE}`}
								fullWidth
								variant='gradient'
							>
								{t('send-transactions:airdrop')}
							</LinkButton>
						</div>
					</SendingCard>
				</div>
				<div className='mt-8 flex flex-col gap-3'>
					<Title>{t('send-transactions:previous-transactions')}</Title>
					<SendTransactionsTable />
				</div>
			</LayoutContainer>
		</Page>
	)
}
