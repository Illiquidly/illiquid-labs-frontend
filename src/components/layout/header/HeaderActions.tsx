import { CreateListingAddIcon } from 'assets/icons/mixed/CreateListingAddIcon'
import { LinkButton } from 'components/ui/LinkButton'
import { useHeaderActions } from './hooks/useHeaderActions'
import { NotificationsBell } from './NotificationsBell'
import { Profile } from './Profile'

interface CreateListingLinkProps {
	href: string
}

/** Only an icon on small screens. */
const CreateListingLink = ({ href }: CreateListingLinkProps) => (
	<LinkButton
		variant='gradient'
		href={href}
		aria-label='Create Listing'
		className='!p-3 sm:!px-4 sm:!py-2.5'
	>
		<CreateListingAddIcon />
		<span className='ml-2 hidden whitespace-nowrap sm:block'>Create Listing</span>
	</LinkButton>
)

/** Right side of the header, which depends on the page. */
export const HeaderActions = () => {
	const { exit, createHref } = useHeaderActions()

	if (exit) {
		return (
			<LinkButton
				className='overflow-hidden text-ellipsis whitespace-nowrap px-2.5 text-xs sm:px-4 sm:text-sm'
				variant='secondary'
				href={exit.href}
			>
				{exit.label}
			</LinkButton>
		)
	}

	return (
		<div className='flex gap-1.5 sm:gap-2'>
			<NotificationsBell />
			<Profile />
			{createHref && <CreateListingLink href={createHref} />}
		</div>
	)
}
