import { useNameService } from 'modules/profiles/useNameService'
import { UserAvatar } from 'modules/profiles/UserAvatar'
import { getShortText } from 'utils/js/getShortText'

const ADDRESS_LETTERS = 10

const Banner = () => (
	<div className='flex h-[34px] w-full items-center justify-center gap-1 rounded bg-primary200'>
		<div>🎊</div>
		<div>🥳</div>
		<div className='text-center font-body text-base font-semibold leading-[19px]'>
			Raffle Winner!
		</div>
		<div>🥳</div>
		<div>🎊</div>
	</div>
)

interface Props {
	address: string
}

const WinnerProfile = ({ address }: Props) => {
	const [profile] = useNameService([address])

	return (
		<div className='flex items-center gap-2.5'>
			<div className='flex h-[34px] w-[34px] items-center justify-center overflow-hidden rounded-lg'>
				<UserAvatar imageUrl={profile?.image} />
			</div>
			<div className='flex flex-col justify-center'>
				<div className='font-body text-sm font-semibold leading-[17px] text-gray1000'>
					{profile?.name}
				</div>
				<div className='text-center font-body text-base font-semibold leading-[19px] text-gray700'>
					{getShortText(address, ADDRESS_LETTERS)}
				</div>
			</div>
		</div>
	)
}

/** Winner panel attached to the bottom of a raffle card. */
export const RaffleWinner = ({ address }: Props) => (
	<div className='flex h-[130px] flex-col justify-between rounded-b-card bg-primary100 px-2.5 py-4.5'>
		<Banner />
		<WinnerProfile address={address} />
	</div>
)
