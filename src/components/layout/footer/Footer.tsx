import { useTranslation } from 'next-i18next/pages'
import IlliquidlyFooterLogo from 'assets/images/IlliquidLabsLogo'
import * as ROUTES from 'constants/routes'
import { DiscordIcon, TwitterIcon } from 'assets/icons/mixed'
import moment from 'moment'
import { Link } from '../../link'
import { Button } from '../../ui/button'
import { cn } from 'utils/cn'
import { LayoutContainer } from '../layout'

const lightTextClassName =
	'font-body text-base font-medium leading-6 text-gray600'
const linkTextClassName =
	'font-body text-base font-medium leading-6 hover:cursor-pointer'

function Footer() {
	const { t } = useTranslation('common')

	return (
		<div className='mt-auto hidden w-full bg-dark200 pt-12 pb-[34px] md:block'>
			<LayoutContainer>
				<div className='flex w-full'>
					<div className='flex max-w-[414px] flex-col'>
						<div className='max-h-[38.63px] max-w-[127px] cursor-pointer sm:max-h-[42px] sm:max-w-[161px]'>
							<Link href={ROUTES.DASHBOARD}>
								<IlliquidlyFooterLogo width='100%' height='100%' />
							</Link>
						</div>
						<div className={cn(lightTextClassName, 'mt-4 mb-10')}>
							{t('description')}
						</div>

						<div className='mt-auto flex items-center gap-5'>
							<Button
								onClick={() => window.open(ROUTES.GITBOOK, '_blank')}
								variant='primary'
								size='small'
							>
								<span className='text-sm'>{t('litepaper')}</span>
							</Button>
							<button
								type='button'
								className='inline-flex h-6 w-6 items-center justify-center p-0'
								onClick={() => window.open(ROUTES.TWITTER, '_blank')}
							>
								<TwitterIcon />
							</button>
							<button
								type='button'
								className='inline-flex h-7 w-7 items-center justify-center p-0'
								onClick={() => window.open(ROUTES.DISCORD, '_blank')}
							>
								<DiscordIcon />
							</button>
						</div>
					</div>

					<div className='flex flex-1 flex-col items-end justify-between'>
						<div className='mr-4 flex gap-8'>
							<Link href={ROUTES.DASHBOARD}>
								<div className={linkTextClassName}>{t('links.dashboard')}</div>
							</Link>
							<Link href={ROUTES.TRADE_LISTINGS}>
								<div className={linkTextClassName}>{t('links.trade')}</div>
							</Link>
							<Link href={ROUTES.SEND_TRANSACTIONS}>
								<div className={linkTextClassName}>{t('links.send')}</div>
							</Link>
							<Link href={ROUTES.LOAN_LISTINGS}>
								<div className={linkTextClassName}>{t('links.loans')}</div>
							</Link>
							<Link href={ROUTES.RAFFLE_LISTINGS}>
								<div className={linkTextClassName}>{t('links.raffles')}</div>
							</Link>
							<Link href={ROUTES.MIGRATION}>
								<div className={linkTextClassName}>{t('links.migrate')}</div>
							</Link>
						</div>

						<div className='flex flex-col justify-end text-end'>
							<div className={lightTextClassName}>{t('audit')}</div>
							<div className={lightTextClassName}>
								{`${t('click')} `}
								<span
									onClick={() => window.open(ROUTES.AUDIT, '_blank')}
									className='cursor-pointer text-primary200'
								>
									{t('here')}
								</span>
								{` ${t('to-see-reports')}`}
							</div>
						</div>

						<div className='mb-2 flex'>
							<div className={lightTextClassName}>
								{t('trademark', { year: moment().year().toString() })}
							</div>
						</div>
					</div>
				</div>
			</LayoutContainer>
		</div>
	)
}

export default Footer
