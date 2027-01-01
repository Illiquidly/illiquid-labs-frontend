import Image from 'next/image'
import logoImage from 'assets/images/logo.webp'
import * as ROUTES from 'constants/routes'
import { DiscordIcon, TwitterIcon } from 'assets/icons/mixed'
import { Link } from '../../link'
import { Button } from '../../ui/button'
import { cn } from 'utils/cn'
import { LayoutContainer } from '../layout'
import { currentYear } from 'utils/js/date'

const lightTextClassName =
	'font-body text-base font-medium leading-6 text-gray600'
const linkTextClassName =
	'font-body text-base font-medium leading-6 hover:cursor-pointer'

function Footer() {
	return (
		<div className='mt-auto hidden w-full bg-dark200 pt-12 pb-8.5 md:block'>
			<LayoutContainer>
				<div className='flex w-full'>
					<div className='flex max-w-[414px] flex-col'>
						<div className='max-h-[38.63px] max-w-[127px] cursor-pointer sm:max-h-control sm:max-w-[161px]'>
							<Link href={ROUTES.DASHBOARD}>
								<Image
									src={logoImage}
									width={161}
									height={36}
									alt='Illiquid Labs'
									className='h-full w-full object-contain'
								/>
							</Link>
						</div>
						<div className={cn(lightTextClassName, 'mt-4 mb-10')}>
							{
								'The first NFT P2P trading platform and tooling to enter the Cosmos! Trade, Raffle & Collateralise your NFTs to unlock new potential for your collections.'
							}
						</div>

						<div className='mt-auto flex items-center gap-5'>
							<Button
								onClick={() => window.open(ROUTES.GITBOOK, '_blank')}
								variant='primary'
								size='small'
							>
								<span className='text-sm'>Litepaper</span>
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
								<div className={linkTextClassName}>Dashboard</div>
							</Link>
							<Link href={ROUTES.TRADE_LISTINGS}>
								<div className={linkTextClassName}>Trade</div>
							</Link>
							<Link href={ROUTES.SEND_TRANSACTIONS}>
								<div className={linkTextClassName}>Send</div>
							</Link>
							<Link href={ROUTES.LOAN_LISTINGS}>
								<div className={linkTextClassName}>Loans</div>
							</Link>
							<Link href={ROUTES.RAFFLE_LISTINGS}>
								<div className={linkTextClassName}>Raffles</div>
							</Link>
							<Link href={ROUTES.MIGRATION}>
								<div className={linkTextClassName}>Migrate</div>
							</Link>
						</div>

						<div className='flex flex-col justify-end text-end'>
							<div className={lightTextClassName}>
								Illiquid Labs tooling is audited for your safety
							</div>
							<div className={lightTextClassName}>
								{`${'Click'} `}
								<span
									onClick={() => window.open(ROUTES.AUDIT, '_blank')}
									className='cursor-pointer text-primary200'
								>
									here
								</span>
								{` ${'to see reports'}`}
							</div>
						</div>

						<div className='mb-2 flex'>
							<div className={lightTextClassName}>
								{`© ${currentYear().toString()} Illiquid Labs`}
							</div>
						</div>
					</div>
				</div>
			</LayoutContainer>
		</div>
	)
}

export default Footer
