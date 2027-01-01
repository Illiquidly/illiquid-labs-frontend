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
} from 'components/ui'

import { Raffle } from 'services/api/rafflesService'
import { AvatarIcon, ConfettiIcon } from 'assets/icons/mixed'
import useAddress from 'hooks/useAddress'
import useNameService from 'hooks/useNameService'
import { fromIPFSImageURLtoImageURL } from 'utils/blockchain/ipfs'
import { fromNow } from 'utils/js/date'
import {
	NameServiceImagePlaceholder,
	NameLabel,
	NameServiceImage,
} from 'components/listing-details'

interface RaffleParticipantsTableProps {
	raffle?: Raffle
	excludeTopBorder?: boolean
}
function RaffleParticipantsTable({
	raffle,
	excludeTopBorder = false,
}: RaffleParticipantsTableProps) {
	const columns: Array<string> = ['User', 'Tickets', 'Date']

	const myAddress = useAddress()

	const participants = (raffle?.participants ?? [])
		.map(raffleParticipant => ({
			isWinner: raffleParticipant?.user === raffle?.raffleInfo?.winner,
			...raffleParticipant,
		}))
		.sort((a, b) => {
			if (a.isWinner !== b.isWinner) {
				return a.isWinner ? -1 : 1
			}

			const aIsMine = a.user === myAddress
			const bIsMine = b.user === myAddress
			if (aIsMine !== bIsMine) {
				return aIsMine ? -1 : 1
			}

			return (b.ticketNumber ?? 0) - (a.ticketNumber ?? 0)
		})

	const nameServiceResolutions = useNameService(participants.map(p => p.user))

	return (
		<div className='flex flex-col pb-11 w-full'>
			<Table
				style={
					excludeTopBorder ? { borderTopRightRadius: 0, borderTopLeftRadius: 0 } : {}
				}
			>
				<TableHead>
					<TableHeadRow>
						{(columns || []).map(col => (
							<TableHeadRowCell key={col}>{col}</TableHeadRowCell>
						))}
						<TableHeadRowCell />
					</TableHeadRow>
				</TableHead>
				<TableBody>
					{participants.map((raffleParticipant, index) => {
						const name = nameServiceResolutions[index]?.extension?.name ?? ''
						const profileImage = nameServiceResolutions[index]?.extension?.image ?? ''

						return (
							<TableBodyRow key={raffleParticipant.id}>
								<TableBodyRowCell style={{ verticalAlign: 'top' }}>
									<div className='flex gap-3'>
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
												<div>{raffleParticipant?.user ?? ''}</div>
											</OverflowTip>
										</div>
									</div>
								</TableBodyRowCell>
								<TableBodyRowCell>
									<div className='flex justify-start'>
										{raffleParticipant?.ticketNumber ?? ''}
									</div>
								</TableBodyRowCell>

								<TableBodyRowCell>
									<div className='flex justify-start min-w-[160px]'>
										{fromNow(raffleParticipant?.updatedAt)}
									</div>
								</TableBodyRowCell>
								<TableBodyRowCell>
									<div className='flex gap-3 justify-end min-w-[160px]'>
										{raffleParticipant.isWinner && (
											<Button className='pointer-events-none' variant='primary'>
												<div className='flex mr-2.5'>
													<ConfettiIcon />
												</div>
												Raffler Winner!
											</Button>
										)}
									</div>
								</TableBodyRowCell>
							</TableBodyRow>
						)
					})}
				</TableBody>
			</Table>
		</div>
	)
}

export default RaffleParticipantsTable
