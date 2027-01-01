'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { BurgerMenuIcon } from 'assets/icons/mixed/BurgerMenuIcon'
import { CloseIcon } from 'assets/icons/mixed/CloseIcon'
import { LayoutContainer } from 'components/layout/LayoutContainer'
import { Logo } from 'components/layout/Logo'
import { cn } from 'utils/cn'
import { HeaderActions } from './HeaderActions'
import { usePopup } from './hooks/usePopup'
import {
	MOBILE_NAVIGATION_ITEMS,
	NAVIGATION_ITEMS,
	NavigationItem,
} from './navigation'

interface DesktopNavigationLinkProps {
	item: NavigationItem
}

const DesktopNavigationLink = ({
	item: { href, section, label, icon },
}: DesktopNavigationLinkProps) => {
	const pathname = usePathname()
	const isActive = section !== undefined && pathname.startsWith(section)

	return (
		<Link
			href={href}
			className={cn(
				'flex cursor-pointer items-center gap-3 rounded-lg px-3 py-1',
				isActive ? 'bg-dark300 text-gray1000' : 'text-gray600 hover:text-gray700',
			)}
		>
			<span className='text-sm font-semibold leading-6'>{label}</span>
			<span className='hidden xl:inline-flex'>{icon}</span>
		</Link>
	)
}

const DesktopNavigation = () => (
	<nav className='ml-6 hidden items-center justify-start gap-2 lg:flex'>
		{NAVIGATION_ITEMS.map(item => (
			<DesktopNavigationLink key={item.label} item={item} />
		))}
	</nav>
)

interface MenuButtonProps {
	isOpen: boolean
	onClick: () => void
}

const MenuButton = ({ isOpen, onClick }: MenuButtonProps) => (
	<button
		type='button'
		aria-label='Menu'
		aria-expanded={isOpen}
		className='ml-3.5 inline-flex items-center justify-center lg:hidden'
		onClick={onClick}
	>
		{isOpen ? <CloseIcon width='16px' height='16px' /> : <BurgerMenuIcon />}
	</button>
)

interface MobileNavigationProps {
	onClose: () => void
}

/** Menu that covers the page on small screens. Any click closes it, also one on a link. */
const MobileNavigation = ({ onClose }: MobileNavigationProps) => (
	<div
		className='fixed inset-x-0 bottom-0 top-[80px] z-header-dropdown flex bg-black/70 pl-[43px] lg:hidden'
		onClick={onClose}
	>
		<nav className='flex flex-1 flex-col bg-dark400 px-4 py-3'>
			{MOBILE_NAVIGATION_ITEMS.map(({ href, label, icon }) => (
				<Link
					key={label}
					href={href}
					className='flex h-[55px] cursor-pointer items-center gap-3 rounded-lg bg-dark400 px-6 text-gray600 hover:bg-dark200 hover:text-gray700'
				>
					{icon}
					<span className='text-sm font-semibold leading-6'>{label}</span>
				</Link>
			))}
		</nav>
	</div>
)

export const Header = () => {
	const { isOpen, toggle, close } = usePopup()

	return (
		<header className='fixed top-0 z-header flex min-h-[80px] w-full bg-dark400 py-4.5'>
			<LayoutContainer>
				<div className='flex items-center'>
					<Logo isPriority />
					<DesktopNavigation />
					<div className='ml-auto flex items-center'>
						<HeaderActions />
						<MenuButton isOpen={isOpen} onClick={toggle} />
					</div>
				</div>
			</LayoutContainer>

			{isOpen && <MobileNavigation onClose={close} />}
		</header>
	)
}
