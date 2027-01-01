import {
	Table,
	TableHead,
	TableHeadRow,
	TableHeadRowCell,
	TableBody,
	TableBodyRow,
	TableBodyRowCell,
	OverflowTip,
	Button,
	Tabs,
	Tab,
} from 'components/ui'
import React from 'react'

import { useQuery } from '@tanstack/react-query'
import NiceModal from '@ebay/nice-modal-react'
import useAddress from 'hooks/useAddress'
import { SendTransaction, SenderService } from 'services/api/senderService'
import { SEND_TRANSACTIONS } from 'constants/useQueryKeys'
import {
	getNetworkName,
	getTransactionExplorer,
} from 'utils/blockchain/terraUtils'
import getShortText from 'utils/js/getShortText'
import {
	ViewNFTsModal,
	ViewNFTsModalProps,
	ViewNFTsModalResult,
} from 'components/shared'
import { NFT } from 'services/api/walletNFTsService'
import { asyncAction } from 'utils/js/asyncAction'

import EmptyBox from 'assets/images/EmptyBox'
import { SEND_TYPE } from 'constants/sendTypes'
import { AvatarIcon } from 'assets/icons/mixed'
import { fromIPFSImageURLtoImageURL } from 'utils/blockchain/ipfs'
import useNameService from 'hooks/useNameService'
import ImagePlaceholder from 'assets/images/ImagePlaceholder'
import {
	NameLabel,
	NameServiceImage,
	NameServiceImagePlaceholder,
	PreviewImage,
	PreviewImageContainer,
	PreviewNFTsSection,
	TabsSection,
} from './styled'
import { first, groupBy, last, omit } from 'utils/js/collections'
import { fromNow } from 'utils/js/date'

export enum SEND_TYPE_TABS {
	MULTISENDER = 'MULTISENDER',
	AIRDROPPER = 'AIRDROPPER',
	ALL = 'ALL',
}
function SendTransactionsTable({ previewItemsLimit = 4 }) {
	const networkName = getNetworkName()
	const [sendType, setSendType] = React.useState<SEND_TYPE_TABS>(
		SEND_TYPE_TABS.ALL
	)
	const columns: Array<string> = ["Recipient","NFTs","Transaction id","Sent",""]

	const [page, setPage] = React.useState(1)
	const [infiniteData, setInfiniteData] = React.useState<SendTransaction[]>([])
	const myAddress = useAddress()

	const handleViewAllNFTs = async (nfts: NFT[]) => {
		await asyncAction<ViewNFTsModalResult>(
			NiceModal.show(ViewNFTsModal, {
				nfts,
				title: "All NFTs",
			} as ViewNFTsModalProps)
		)
	}

	React.useEffect(() => {
		setInfiniteData([])
		setPage(1)
	}, [networkName, sendType])

	const { data: transactions, isLoading } = useQuery({
		queryKey: [SEND_TRANSACTIONS, networkName, page, sendType, myAddress],
		queryFn: async () =>
			SenderService.getAllTransactions(
				networkName,
				{
					senders: [myAddress],
					memo: {
						[SEND_TYPE_TABS.AIRDROPPER]: SEND_TYPE.AIRDROP_TYPE,
						[SEND_TYPE_TABS.MULTISENDER]: SEND_TYPE.MULTI_SEND_TYPE,
						[SEND_TYPE_TABS.ALL]: undefined,
					}[sendType],
				},
				{
					limit: 5,
					page,
				}
			),
		enabled: !!myAddress,
		retry: true,
	})

	const getUniqueTransferred = React.useCallback((data: SendTransaction[]) => {
		const parsed = (data ?? []).flatMap(transaction =>
			(transaction?.sentAssets ?? []).map(asset => ({
				...asset,
				...omit(transaction, 'sentAssets'),
				id: `${transaction.id}_${asset.cw721Token?.collectionAddress}_${asset.cw721Token?.tokenId}`,
			}))
		)

		return Object.values(
			groupBy(parsed, tx => `${tx.recipient}_${tx.txHash}`)
		).map(assets => ({
			...omit(assets[0], 'cw721Token'),
			sentAssets: assets,
		}))
	}, [])

	React.useEffect(
		() =>
			transactions && setInfiniteData(prev => [...prev, ...transactions.data]),
		[transactions]
	)

	const uniqueTransfers = getUniqueTransferred(infiniteData)

	const nameServiceResolutions = useNameService(
		uniqueTransfers.map(ut => ut.recipient)
	)

	return (
		<div className='flex flex-col pb-[45px] w-full'>
			<TabsSection>
				<Tabs
					onChange={e => setSendType(e.target.value as SEND_TYPE_TABS)}
					value={sendType}
					name='listings'
				>
					<Tab value={SEND_TYPE_TABS.ALL}>{"All"}</Tab>

					<Tab value={SEND_TYPE_TABS.MULTISENDER}>
						{"Multisender"}
					</Tab>
					<Tab value={SEND_TYPE_TABS.AIRDROPPER}>
						{"Airdropper"}
					</Tab>
				</Tabs>
			</TabsSection>
			{infiniteData.length ? (
				<Table>
					<TableHead>
						<TableHeadRow>
							{columns.map(col => (
								<TableHeadRowCell key={col}>{col}</TableHeadRowCell>
							))}
						</TableHeadRow>
					</TableHead>
					<TableBody>
						{uniqueTransfers.map((transaction, index) => {
							const { id } = transaction

							const nfts = (transaction?.sentAssets ?? []).map(
								asset => asset.cw721Token
							)

							const profileImage = nameServiceResolutions[index]?.extension?.image
							const name = nameServiceResolutions[index]?.extension?.name

							return (
								<TableBodyRow key={id} onClick={() => handleViewAllNFTs(nfts)}>
									<TableBodyRowCell>
										<div className='flex gap-3 flex-1'>
											<NameServiceImagePlaceholder>
												{profileImage ? (
													<NameServiceImage src={fromIPFSImageURLtoImageURL(profileImage)} />
												) : (
													<AvatarIcon width='100%' height='100%' />
												)}
											</NameServiceImagePlaceholder>
											<div>
												<OverflowTip>
													<NameLabel>{name}</NameLabel>
												</OverflowTip>
												<OverflowTip>
													<div>{first(transaction?.sentAssets)?.recipient ?? ''}</div>
												</OverflowTip>
												<OverflowTip>
													<div>{`"${last(transaction.memo.split(':'))}"`}</div>
												</OverflowTip>
											</div>
										</div>
									</TableBodyRowCell>
									<TableBodyRowCell>
										<div className='flex flex-1 max-w-[144px] justify-start'>
											<PreviewNFTsSection>
												{nfts.slice(0, previewItemsLimit).map(nft => (
													<PreviewImageContainer
														key={`${nft.collectionAddress}_${nft.tokenId}`}
													>
														{nft.imageUrl?.every(img => img === '') ? (
															<ImagePlaceholder width='18px' height='18px' />
														) : (
															<PreviewImage src={nft.imageUrl ?? []} />
														)}
													</PreviewImageContainer>
												))}
												{(nfts || []).slice(previewItemsLimit).length
													? `+${(nfts || []).slice(previewItemsLimit).length}`
													: ''}
											</PreviewNFTsSection>
										</div>
									</TableBodyRowCell>
									<TableBodyRowCell>
										<div className='flex min-w-[160px] justify-start'>
											{getShortText(transaction.txHash, 6)}
										</div>
									</TableBodyRowCell>
									<TableBodyRowCell>
										<div className='capitalize'>
											<div className='flex min-w-[100px] justify-start'>
												{fromNow(transaction.date)}
											</div>
										</div>
									</TableBodyRowCell>
									<TableBodyRowCell
										onClick={e => {
											e.stopPropagation()
											e.preventDefault()
										}}
									>
										<div className='flex min-w-[172px] justify-start'>
											<Button
												onClick={async () =>
													window.open(getTransactionExplorer(transaction.txHash), '_blank')
												}
												variant='secondary'
											>
												{"View Transaction"}
											</Button>
										</div>
									</TableBodyRowCell>
								</TableBodyRow>
							)
						})}
					</TableBody>
				</Table>
			) : (
				<div className='flex w-full h-[287px] items-center justify-center flex-col bg-dark400 rounded-[20px]'>
					<EmptyBox />
					<div className="font-['Inter'] font-medium text-2xl leading-8">
						{"No previous transactions."}
					</div>
				</div>
			)}
			<div className='flex mt-2'>
				{transactions?.data && !!transactions.data?.length && !isLoading && (
					<Button
						disabled={transactions?.page === transactions.pageCount}
						fullWidth
						variant='dark'
						onClick={() => setPage(prev => prev + 1)}
					>
						{"Show more"}
					</Button>
				)}
			</div>
		</div>
	)
}


export default SendTransactionsTable
