import { Column } from 'components/ui/DataTable'
import { LinkButton } from 'components/ui/LinkButton'
import { RelativeTime } from 'components/ui/RelativeTime'
import { getTransactionExplorer } from 'modules/blockchain/getTransactionExplorer'
import { NFTsCell } from 'modules/nfts/NFTsCell'
import { NameServiceProfile } from 'modules/profiles/nameServiceContract'
import { UserCell } from 'modules/profiles/UserCell'
import { getShortText } from 'utils/js/getShortText'
import { Transfer } from './getTransfers'

const VISIBLE_NFTS = 4
const HASH_LETTERS = 6

interface TransferRow extends Transfer {
	/** Name-service profile of the recipient. */
	profile?: NameServiceProfile
}

export const TRANSFER_COLUMNS: Column<TransferRow>[] = [
	{
		title: 'Recipient',
		render: ({ profile, recipient, comment }) => (
			<UserCell profile={profile} address={recipient} comment={`"${comment}"`} />
		),
	},
	{
		title: 'NFTs',
		render: ({ nfts }) => <NFTsCell nfts={nfts} visibleCount={VISIBLE_NFTS} />,
	},
	{
		title: 'Transaction id',
		render: ({ txHash }) => (
			<div className='min-w-[160px]'>{getShortText(txHash, HASH_LETTERS)}</div>
		),
	},
	{
		title: 'Sent',
		render: ({ date }) => (
			<div className='min-w-[100px] capitalize'>
				<RelativeTime date={date} />
			</div>
		),
	},
	{
		title: '',
		hasActions: true,
		render: ({ txHash }) => (
			<div className='flex min-w-[172px]'>
				<LinkButton
					href={getTransactionExplorer(txHash)}
					target='_blank'
					variant='secondary'
				>
					View Transaction
				</LinkButton>
			</div>
		),
	},
]
