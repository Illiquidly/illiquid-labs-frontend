import { OverflowTip } from 'components/ui/OverflowTip'
import { UserAvatar } from './UserAvatar'

interface Props {
	profile?: { name?: string; image?: string }
	address: string
	/** Already in quotes. */
	comment?: string
}

/** Table cell with a wallet's picture, name and address. */
export const UserCell = ({ profile, address, comment }: Props) => (
	<div className='flex flex-1 gap-3'>
		<div className='flex h-[52px] w-[52px] flex-col items-center justify-center overflow-hidden rounded-lg bg-dark100'>
			<UserAvatar imageUrl={profile?.image} />
		</div>
		<div>
			<OverflowTip>
				<div className='font-body text-sm font-bold leading-5 text-gray1000'>
					{profile?.name}
				</div>
			</OverflowTip>
			<OverflowTip>
				<div>{address}</div>
			</OverflowTip>
			{comment != null && (
				<OverflowTip>
					<div>{comment}</div>
				</OverflowTip>
			)}
		</div>
	</div>
)
