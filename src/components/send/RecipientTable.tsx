import {
	Button,
	OverflowTip,
	Table,
	TableBody,
	TableBodyRow,
	TableBodyRowCell,
	TableHead,
	TableHeadRow,
	TableHeadRowCell,
} from 'components/ui'
import { useTranslation } from 'next-i18next/pages'
import React from 'react'
import { NFT } from 'services/api/walletNFTsService'
import getShortText from 'utils/js/getShortText'
import useInfiniteData from 'hooks/react/useInfiniteData'
import { asStringArray } from 'utils/js/asStringArray'

interface RecipientTableProps {
	nfts: (NFT & { recipient: string })[]
}

export default function RecipientTable({ nfts }: RecipientTableProps) {
	const { t } = useTranslation(['send'])

	const columns: Array<string> = asStringArray(t('send:recipients.table.columns', {
		returnObjects: true,
	}))

	const { data, loadMore, hasMore } = useInfiniteData<
		NFT & { recipient: string }
	>({
		data: nfts,
		perPage: 10,
	})

	return (
		<div className='flex flex-col pb-2 w-full'>
			<Table>
				<TableHead>
					<TableHeadRow>
						{(columns || []).map(col => (
							<TableHeadRowCell key={col}>{col}</TableHeadRowCell>
						))}
					</TableHeadRow>
				</TableHead>
				<TableBody>
					{(data ?? []).map(nft => {
						return (
							<TableBodyRow key={`${nft.collectionAddress}_${nft.tokenId}`}>
								<TableBodyRowCell>
									<OverflowTip>
										<div>{getShortText(nft?.recipient ?? '', 10)}</div>
									</OverflowTip>
								</TableBodyRowCell>
								<TableBodyRowCell>
									<div className='flex justify-start'>
										{getShortText(nft?.collectionAddress ?? '', 10)}
									</div>
								</TableBodyRowCell>

								<TableBodyRowCell>
									<div className='flex justify-start'>
										{nft?.tokenId ?? ''}
									</div>
								</TableBodyRowCell>
							</TableBodyRow>
						)
					})}
				</TableBody>
			</Table>
			<div className='flex mt-2'>
				<Button disabled={!hasMore} fullWidth variant='dark' onClick={loadMore}>
					{t('common:show-more')}
				</Button>
			</div>
		</div>
	)
}
