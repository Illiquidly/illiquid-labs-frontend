import { ChevronDownSmallIcon } from 'assets/icons/24ptOutline/ChevronDownSmallIcon'
import { ChevronUpSmallIcon } from 'assets/icons/24ptOutline/ChevronUpSmallIcon'
import { Button } from 'components/ui/button/Button'
import { OverflowTip } from 'components/ui/OverflowTip'
import { UserAvatar } from 'modules/profiles/UserAvatar'
import { HeaderPopup } from './HeaderPopup'
import { useProfile } from './hooks/useProfile'

interface WalletNameProps {
	name: string
	addressLabel: string
}

const WalletName = ({ name, addressLabel }: WalletNameProps) => (
	<div className='hidden flex-col items-start gap-0.5 overflow-hidden text-xs font-bold leading-3 sm:flex sm:w-[107px]'>
		<OverflowTip>
			<div className='text-gray1000'>{name}</div>
		</OverflowTip>
		<div className='text-[#b8bac1]'>{addressLabel}</div>
	</div>
)

interface ProfileMenuProps {
	items: { label: string; onClick: () => void }[]
}

const ProfileMenu = ({ items }: ProfileMenuProps) => (
	<div className='flex w-full flex-col rounded-lg bg-dark300 sm:w-[195px]'>
		{items.map(({ label, onClick }) => (
			<button
				key={label}
				type='button'
				className='flex h-10 cursor-pointer items-center justify-start border border-dark500 px-4 text-sm font-semibold leading-[17px] first:rounded-t-md last:rounded-b-md hover:bg-dark100 active:bg-dark300'
				onClick={onClick}
			>
				{label}
			</button>
		))}
	</div>
)

/** Connected wallet in the header, with a menu to connect, disconnect or view it. */
export const Profile = () => {
	const { imageUrl, name, addressLabel, menu } = useProfile()

	return (
		<div className='relative'>
			<Button
				aria-label='Wallet menu'
				aria-expanded={menu.isOpen}
				onClick={menu.toggle}
				variant='secondary'
				className='!py-1.5 !pl-2.5 !pr-1.5 sm:w-[196px]'
			>
				<div className='flex gap-0.5 sm:gap-2'>
					<div className='h-7 w-7'>
						<UserAvatar imageUrl={imageUrl} />
					</div>
					<WalletName name={name} addressLabel={addressLabel} />
					<div className='flex'>
						{menu.isOpen ? <ChevronUpSmallIcon /> : <ChevronDownSmallIcon />}
					</div>
				</div>
			</Button>
			{menu.isOpen && (
				<HeaderPopup className='sm:w-[196px]' onClose={menu.close}>
					<ProfileMenu items={menu.items} />
				</HeaderPopup>
			)}
		</div>
	)
}
