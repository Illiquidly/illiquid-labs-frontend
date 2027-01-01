import { ReactNode } from 'react'

import { ArrowShapeRightOutlineIcon } from 'assets/icons/20ptOutline/ArrowShapeRightOutlineIcon'
import { DoorArrowRightOutlineIcon } from 'assets/icons/20ptOutline/DoorArrowRightOutlineIcon'
import { LogoVkMusicOutlineIcon } from 'assets/icons/20ptOutline/LogoVkMusicOutlineIcon'
import { TicketOutlineIcon } from 'assets/icons/20ptOutline/TicketOutlineIcon'
import { NotificationOutlineIcon } from 'assets/icons/24ptOutline/NotificationOutlineIcon'
import { WalletOutlineIcon } from 'assets/icons/24ptOutline/WalletOutlineIcon'
import { TradeIcon } from 'assets/icons/mixed/TradeIcon'
import {
	DASHBOARD,
	DASHBOARD_NOTIFICATIONS,
	LOAN_LISTINGS,
	MIGRATION,
	RAFFLE_LISTINGS,
	SEND_TRANSACTIONS,
	TRADE_LISTINGS,
} from 'constants/routes'

export interface NavigationItem {
	href: string
	/** Start of every path that belongs to the item, to highlight it there. */
	section?: string
	label: string
	icon: ReactNode
}

export const NAVIGATION_ITEMS: NavigationItem[] = [
	{
		href: DASHBOARD,
		section: '/dashboard',
		label: 'Dashboard',
		icon: <LogoVkMusicOutlineIcon />,
	},
	{
		href: TRADE_LISTINGS,
		section: '/trade',
		label: 'Trade',
		icon: <TradeIcon />,
	},
	{
		href: SEND_TRANSACTIONS,
		section: '/send',
		label: 'Send',
		icon: <ArrowShapeRightOutlineIcon />,
	},
	{
		href: LOAN_LISTINGS,
		section: '/loan',
		label: 'Loans',
		icon: <WalletOutlineIcon />,
	},
	{
		href: RAFFLE_LISTINGS,
		section: '/raffle',
		label: 'Raffles',
		icon: <TicketOutlineIcon />,
	},
	{
		href: MIGRATION,
		label: 'Migrate',
		icon: <DoorArrowRightOutlineIcon />,
	},
]

/** The bell in the header has no room for a full list on small screens, so the menu links to one. */
export const MOBILE_NAVIGATION_ITEMS: NavigationItem[] = [
	...NAVIGATION_ITEMS,
	{
		href: DASHBOARD_NOTIFICATIONS,
		label: 'Notifications',
		icon: <NotificationOutlineIcon />,
	},
]
