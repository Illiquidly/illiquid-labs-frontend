import Link from 'next/link'

import { DiscordIcon } from 'assets/icons/mixed/DiscordIcon'
import { TwitterIcon } from 'assets/icons/mixed/TwitterIcon'
import { LinkButton } from 'components/ui/LinkButton'
import { AUDIT, DISCORD, GITBOOK, TWITTER } from 'constants/routes'
import { cn } from 'utils/cn'
import { currentYear } from 'utils/js/date'
import { NAVIGATION_ITEMS } from './header/navigation'
import { LayoutContainer } from './LayoutContainer'
import { Logo } from './Logo'

const TEXT_CLASS = 'text-base font-medium leading-6 text-gray600'

const SOCIAL_LINKS = [
	{
		href: TWITTER,
		label: 'X',
		icon: <TwitterIcon />,
		sizeClassName: 'h-6 w-6',
	},
	{
		href: DISCORD,
		label: 'Discord',
		icon: <DiscordIcon />,
		sizeClassName: 'h-7 w-7',
	},
]

const CommunityLinks = () => (
	<div className='mt-auto flex items-center gap-5'>
		<LinkButton href={GITBOOK} size='small' target='_blank' rel='noreferrer'>
			<span className='text-sm'>Litepaper</span>
		</LinkButton>
		{SOCIAL_LINKS.map(({ href, label, icon, sizeClassName }) => (
			<a
				key={href}
				href={href}
				aria-label={label}
				className={cn(
					'inline-flex cursor-pointer items-center justify-center',
					sizeClassName,
				)}
				target='_blank'
				rel='noreferrer'
			>
				{icon}
			</a>
		))}
	</div>
)

const About = () => (
	<div className='flex max-w-[414px] flex-col'>
		<Logo />
		<div className={`${TEXT_CLASS} mb-10 mt-4`}>
			The first NFT P2P trading platform and tooling to enter the Cosmos! Trade,
			Raffle & Collateralise your NFTs to unlock new potential for your
			collections.
		</div>
		<CommunityLinks />
	</div>
)

const Navigation = () => (
	<nav className='mr-4 flex gap-8'>
		{NAVIGATION_ITEMS.map(({ href, label }) => (
			<Link
				key={href}
				href={href}
				className='cursor-pointer text-base font-medium leading-6'
			>
				{label}
			</Link>
		))}
	</nav>
)

const AuditNote = () => (
	<div className={`${TEXT_CLASS} text-end`}>
		Illiquid Labs tooling is audited for your safety
		<br />
		Click{' '}
		<a
			href={AUDIT}
			className='cursor-pointer text-primary200'
			target='_blank'
			rel='noreferrer'
		>
			here
		</a>{' '}
		to see reports
	</div>
)

const Copyright = () => (
	<div className={`${TEXT_CLASS} mb-2`}>
		{`© ${currentYear()} Illiquid Labs`}
	</div>
)

export const Footer = () => (
	<footer className='mt-auto hidden w-full bg-dark200 pb-8.5 pt-12 md:block'>
		<LayoutContainer>
			<div className='flex w-full'>
				<About />
				<div className='flex flex-1 flex-col items-end justify-between'>
					<Navigation />
					<AuditNote />
					<Copyright />
				</div>
			</div>
		</LayoutContainer>
	</footer>
)
