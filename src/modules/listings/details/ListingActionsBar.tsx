import { ArrowLeftIcon } from 'assets/icons/mixed/ArrowLeftIcon'
import { DeleteOutlineIcon } from 'assets/icons/mixed/DeleteOutlineIcon'
import { PenOutlineIcon } from 'assets/icons/mixed/PenOutlineIcon'
import { ShareOutlineIcon } from 'assets/icons/mixed/ShareOutlineIcon'
import { Button } from 'components/ui/button/Button'
import { LinkButton } from 'components/ui/LinkButton'
import { getShareUrl } from 'utils/js/getShareUrl'

const BUTTON_CLASS = 'h-10 min-w-[44px] p-3'

const LABEL_CLASS = 'ml-2 hidden md:block'

const BackLink = ({ href }: { href: string }) => (
	<div className='flex justify-start'>
		<LinkButton
			href={href}
			className='h-10 p-3'
			variant='secondary'
			startIcon={<ArrowLeftIcon />}
		>
			Back to Listings
		</LinkButton>
	</div>
)

/** What the owner of a listing can do with it. */
export interface OwnerActions {
	permissions: { isMine: boolean; canModify: boolean }
	edit: () => void
	remove: () => void
}

interface OwnerButtonsProps {
	actions: OwnerActions
	shareText: string
}

const OwnerButtons = ({ actions, shareText }: OwnerButtonsProps) => {
	const buttons = [
		{ label: 'Edit', icon: <PenOutlineIcon />, onClick: actions.edit },
		{ label: 'Remove', icon: <DeleteOutlineIcon />, onClick: actions.remove },
	]

	return (
		<div className='flex justify-end gap-1.5'>
			{buttons.map(({ label, icon, onClick }) => (
				<Button
					key={label}
					variant='secondary'
					className={BUTTON_CLASS}
					disabled={!actions.permissions.canModify}
					onClick={onClick}
				>
					{icon}
					<div className={LABEL_CLASS}>{label}</div>
				</Button>
			))}
			{/* Ownership is only known in the browser, so `window` exists here. */}
			<LinkButton
				href={getShareUrl(shareText, window.location.href)}
				target='_blank'
				variant='secondary'
				className={BUTTON_CLASS}
			>
				<ShareOutlineIcon />
				<div className={LABEL_CLASS}>Share</div>
			</LinkButton>
		</div>
	)
}

interface Props extends OwnerButtonsProps {
	backHref: string
}

/** Top row of a details page: back to the listings, and the owner's actions. */
export const ListingActionsBar = ({ backHref, actions, shareText }: Props) => (
	<div className='mt-3 flex flex-1 justify-between sm:mt-6 md:mt-5.5'>
		<BackLink href={backHref} />
		{actions.permissions.isMine && (
			<OwnerButtons actions={actions} shareText={shareText} />
		)}
	</div>
)
