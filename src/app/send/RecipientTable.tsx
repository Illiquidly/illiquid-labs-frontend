import { DataTable } from 'components/ui/DataTable'
import { LoadMoreButton } from 'components/ui/LoadMoreButton'
import { getNFTKey } from 'modules/listings/assets'
import { getShortText } from 'utils/js/getShortText'
import { useVisibleRecipients } from './hooks/useVisibleRecipients'
import { AirdropNFT } from './types'

const ADDRESS_LETTERS = 10

const COLUMNS = [
	{
		title: 'Recipient',
		render: ({ recipient }: AirdropNFT) =>
			getShortText(recipient, ADDRESS_LETTERS),
	},
	{
		title: 'Collection Address',
		render: ({ collectionAddress }: AirdropNFT) =>
			getShortText(collectionAddress, ADDRESS_LETTERS),
	},
	{ title: 'Token Id', render: ({ tokenId }: AirdropNFT) => tokenId },
]

interface Props {
	nfts: AirdropNFT[]
}

/** NFTs of an airdrop and who receives them. A CSV file can hold thousands, so it shows a few at a time. */
export const RecipientTable = ({ nfts }: Props) => {
	const recipients = useVisibleRecipients(nfts)

	return (
		<div className='flex w-full flex-col'>
			<DataTable columns={COLUMNS} rows={recipients.items} getRowKey={getNFTKey} />
			<LoadMoreButton className='mt-2' list={recipients} />
		</div>
	)
}
