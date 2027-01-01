import Image from 'next/image'
import logoImage from 'assets/images/logo.webp'
import { Link } from 'components/link'
import * as ROUTES from 'constants/routes'
import useHeaderActions from 'hooks/useHeaderActions'
import {
	ArrowShapeRightOutlineIcon,
	DoorArrowRightOutlineIcon,
	LogoVkMusicOutlineIcon,
	TicketOutlineIcon,
} from 'assets/icons/20ptOutline'
import TradeIcon from 'assets/icons/mixed/components/TradeIcon'
import {
	NotificationOutlineIcon,
	WalletOutlineIcon,
} from 'assets/icons/24ptOutline'
import { BurgerMenuIcon, CloseIcon } from 'assets/icons/mixed'
import useIsTablet from 'hooks/react/useIsTablet'
import React from 'react'
import { useRouter } from 'next/router'
import { DefaultActions } from 'components/shared/header-actions/default-actions'
import { HEADER_HEIGHT } from 'constants/components'
import { cn } from 'utils/cn'
import { LayoutContainer } from '../layout'

interface LinkContentProps {
	active?: boolean
	className?: string
	style?: React.CSSProperties
	children: React.ReactNode
}

/** Navigation item chrome used by the desktop header and the mobile menu. */
function LinkContent({ active, className, style, children }: LinkContentProps) {
	return (
		<div
			style={style}
			className={cn(
				'flex items-center gap-3 rounded-lg px-3 py-1 text-gray600 hover:cursor-pointer',
				active
					? 'bg-dark300 text-gray1000 hover:text-gray1000'
					: 'hover:text-gray700',
				className,
			)}
		>
			{children}
		</div>
	)
}

function Header() {
	const headerActions = useHeaderActions()
	const isTablet = useIsTablet()
	const [isMenuOpen, setMenuOpen] = React.useState<boolean>(false)
	const router = useRouter()
	React.useEffect(() => {
		// Close on resize
		if (!isTablet) {
			setMenuOpen(false)
		}
	}, [isTablet])

	const navigationRoutes = [
		{
			route: ROUTES.DASHBOARD,
			name: 'dashboard',
			icon: <LogoVkMusicOutlineIcon />,
		},
		{
			route: ROUTES.TRADE_LISTINGS,
			name: 'trade',
			icon: <TradeIcon />,
		},
		{
			route: ROUTES.SEND_TRANSACTIONS,
			name: 'send',
			icon: <ArrowShapeRightOutlineIcon />,
		},
		{
			route: ROUTES.LOAN_LISTINGS,
			name: 'loans',
			icon: <WalletOutlineIcon />,
		},
		{
			route: ROUTES.RAFFLE_LISTINGS,
			name: 'raffles',
			icon: <TicketOutlineIcon />,
		},
		{
			route: ROUTES.MIGRATION,
			name: 'migrate',
			icon: <DoorArrowRightOutlineIcon />,
		},
	]

	const mobileNavigationRoutes = [
		...navigationRoutes,
		{
			route: ROUTES.DASHBOARD_NOTIFICATIONS,
			name: 'notifications',
			icon: <NotificationOutlineIcon />,
		},
	]

	return (
		<header
			className='fixed top-0 z-header flex w-full bg-dark400 py-4.5 [&+*]:pt-[80px]'
			style={{ minHeight: HEADER_HEIGHT }}
		>
			<LayoutContainer>
				<div className='flex items-center'>
					<div className='shrink-0 cursor-pointer'>
						<Link href={ROUTES.DASHBOARD}>
							<Image
								src={logoImage}
								width={161}
								height={36}
								alt='Illiquid Labs'
								className='block h-auto w-[127px] sm:w-[161px]'
							/>
						</Link>
					</div>
					<div className='ml-6 hidden items-center justify-start gap-2 lg:flex'>
						{navigationRoutes.map(({ name, route, icon }) => {
							const isActive = (router.route ?? '').startsWith(`/${name}`)

							return (
								<Link href={route} key={name}>
									<LinkContent active={isActive}>
										<div className='font-body text-sm font-semibold leading-6'>
											{
												{
													dashboard: 'Dashboard',
													trade: 'Trade',
													send: 'Send',
													loans: 'Loans',
													raffles: 'Raffles',
													migrate: 'Migrate',
													notifications: 'Notifications',
												}[name]
											}
										</div>
										<span className='hidden xl:inline-flex'>{icon}</span>
									</LinkContent>
								</Link>
							)
						})}
					</div>
					<div className='ml-auto flex items-center'>
						<div className='flex'>{headerActions || <DefaultActions />}</div>
						<div className='ml-3.5 flex lg:hidden'>
							<button
								type='button'
								className='inline-flex items-center justify-center p-0'
								onClick={() => setMenuOpen(isOpen => !isOpen)}
							>
								{isMenuOpen ? (
									<CloseIcon width='16px' height='16px' />
								) : (
									<BurgerMenuIcon />
								)}
							</button>
						</div>
					</div>
				</div>
			</LayoutContainer>
			{isMenuOpen && (
				<div className='fixed inset-x-0 bottom-0 top-[80px] z-header-dropdown flex'>
					<div
						className='w-[43px] bg-[rgba(0,0,0,0.7)]'
						onClick={() => setMenuOpen(false)}
					/>
					<div className='flex flex-1 flex-col bg-dark400 px-4 py-3'>
						<div onClick={() => setMenuOpen(false)} className='flex flex-col'>
							{mobileNavigationRoutes.map(({ name, route, icon }) => (
								<div
									key={name}
									className='flex h-[55px] items-center rounded-lg bg-dark400 hover:bg-dark200'
								>
									<Link href={route}>
										<LinkContent className='h-full w-full px-6'>
											{icon}
											<div className='font-body text-sm font-semibold leading-6'>
												{
													{
														dashboard: 'Dashboard',
														trade: 'Trade',
														send: 'Send',
														loans: 'Loans',
														raffles: 'Raffles',
														migrate: 'Migrate',
														notifications: 'Notifications',
													}[name]
												}
											</div>
										</LinkContent>
									</Link>
								</div>
							))}
						</div>
					</div>
				</div>
			)}
		</header>
	)
}

export default Header
