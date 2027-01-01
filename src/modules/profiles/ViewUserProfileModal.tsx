import NiceModal from '@ebay/nice-modal-react'

import { WalletIcon } from 'assets/icons/mixed/WalletIcon'
import { DialogFrame } from 'components/dialogs/DialogFrame'
import { Button } from 'components/ui/button/Button'
import { fromIPFSImageURLtoImageURL } from 'modules/blockchain/ipfs'
import { NFTImage } from 'modules/nfts/NFTImage'
import { useAddress } from 'modules/wallet/useAddress'
import { getShortText } from 'utils/js/getShortText'
import { NameServiceProfile } from './nameServiceContract'

const ADDRESS_LETTERS = 8

const ProfilePicture = ({ image }: { image?: string | null }) => (
	<div className='flex h-[117px] w-[117px] items-center justify-center overflow-hidden rounded-full bg-dark200'>
		<NFTImage
			imageUrl={image ? fromIPFSImageURLtoImageURL(image) : []}
			placeholderClassName='h-[57.87px] w-[61.56px]'
			className='min-h-full min-w-full'
		/>
	</div>
)

const WalletAddress = ({ address }: { address: string }) => (
	<div className='flex items-center'>
		<WalletIcon width='13.71px' height='11.43px' />
		<div className='ml-2 font-heebo text-sm leading-[21px] text-gray1000'>
			{getShortText(address, ADDRESS_LETTERS)}
		</div>
	</div>
)

const ProfileActions = () => (
	<div className='flex gap-2.5'>
		<Button variant='gradient' disabled>
			View Collection
		</Button>
		<Button variant='secondary' disabled>
			Edit Profile
		</Button>
	</div>
)

const Bio = ({ text }: { text: string }) => (
	<div className='flex flex-col gap-1 rounded-lg bg-dark400 p-4 font-heebo'>
		<div className='text-base font-medium leading-6 text-gray1000'>Bio</div>
		<div className='text-sm leading-5 text-gray600'>{text}</div>
	</div>
)

interface Props {
	profile?: NameServiceProfile
}

/** Name-service profile of the connected wallet. */
const ViewUserProfileModal = NiceModal.create(({ profile }: Props) => {
	const myAddress = useAddress()

	return (
		<DialogFrame variant='account' title='Your Profile'>
			<div className='rounded-lg bg-dark400 p-4'>
				<div className='flex flex-1 flex-col items-center sm:flex-row sm:gap-4'>
					<ProfilePicture image={profile?.image} />
					<div className='flex flex-1 flex-col items-center gap-2 sm:items-start'>
						<div className='mt-4 text-[21px] font-bold leading-[30px] tracking-[-0.02em] text-natural50'>
							{profile?.publicName ?? profile?.name ?? 'Unnamed'}
						</div>
						<WalletAddress address={myAddress} />
						<ProfileActions />
					</div>
				</div>
			</div>
			<Bio text={profile?.publicBio ?? '-'} />
		</DialogFrame>
	)
})

export default ViewUserProfileModal
