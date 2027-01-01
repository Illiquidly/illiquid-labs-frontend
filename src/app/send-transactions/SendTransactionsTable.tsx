import { EmptyBox } from 'assets/images/EmptyBox'
import { openModal } from 'components/dialogs/openModal'
import { DataTable } from 'components/ui/DataTable'
import { LoadMoreButton } from 'components/ui/LoadMoreButton'
import { RadioGroup } from 'components/ui/RadioGroup'
import { ViewNFTsModal } from 'modules/nfts/lazyModals'
import { SEND_TYPE_TABS } from './constants'
import { TRANSFER_COLUMNS } from './transferColumns'
import { useSendTransactions } from './useSendTransactions'

const NoTransactions = () => (
	<div className='flex h-[287px] w-full flex-col items-center justify-center rounded-panel bg-dark400'>
		<EmptyBox />
		<div className='text-2xl font-medium leading-8'>
			No previous transactions.
		</div>
	</div>
)

/** NFTs the connected wallet sent with the multisender or airdropper. */
export const SendTransactionsTable = () => {
	const { sendType, setSendType, transactions, rows } = useSendTransactions()

	return (
		<div className='flex w-full flex-col pb-11'>
			<div className='mb-3 flex md:max-w-[356px]'>
				<RadioGroup
					variant='tab'
					name='sendType'
					value={sendType}
					onChange={setSendType}
					options={SEND_TYPE_TABS}
				/>
			</div>
			{rows.length > 0 ? (
				<DataTable
					rows={rows}
					getRowKey={({ key }) => key}
					onRowClick={({ nfts }) => openModal(ViewNFTsModal, { nfts })}
					columns={TRANSFER_COLUMNS}
				/>
			) : (
				<NoTransactions />
			)}
			<LoadMoreButton className='mt-2' list={transactions} />
		</div>
	)
}
