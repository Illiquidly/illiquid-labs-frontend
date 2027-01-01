import NiceModal from '@ebay/nice-modal-react'
import { useWallet, WalletStatus } from '@terra-money/wallet-kit'
import { LinkButton } from 'components/link'
import { Button } from 'components/ui'
import { ConnectWalletModal } from 'components/shared/modals/connect-wallet-modal/ConnectWalletModal'
import React from 'react'

interface WatchListEmptyStateProps {
	listingsHref: string
	asset: React.ReactNode
}

/** Shared empty watch-list card used by trade, loan, and raffle dashboard tabs. */
function WatchListEmptyState({
	listingsHref,
	asset,
}: WatchListEmptyStateProps) {
	const wallet = useWallet()

	const connectWallet = () => {
		NiceModal.show(ConnectWalletModal)
	}

	const isWalletDisconnected = wallet.status === WalletStatus.NOT_CONNECTED

	return (
		<div className='flex flex-1 justify-between rounded-panel bg-dark400'>
			<div className='mx-4 my-12 flex max-w-none flex-1 sm:mx-8 sm:max-w-[517px] md:mx-[82px] md:my-[106px]'>
				<div className='flex flex-col gap-3'>
					<div className="font-['Inter'] text-xl font-semibold leading-8 text-gray1000 sm:text-4xl sm:leading-[44px]">
						{"You aren't watching any listings yet."}
					</div>
					<div className="font-['Inter'] text-sm font-normal leading-5 text-gray700 sm:text-xl sm:font-medium sm:leading-8 sm:text-gray1000">
						{'Go explore some offers from the community to find your next gem.'}
					</div>
					<div className='mt-2 flex'>
						{isWalletDisconnected ? (
							<Button onClick={connectWallet} variant='gradient' size='large'>
								{'Connect Wallet'}
							</Button>
						) : (
							<LinkButton variant='gradient' size='large' href={listingsHref}>
								{'Explore Listings'}
							</LinkButton>
						)}
					</div>
				</div>
			</div>
			<div className='mr-6 flex h-full w-[124px] sm:mr-12 sm:w-[164px] md:mr-16 md:w-[280px]'>
				{asset}
			</div>
		</div>
	)
}

export default WatchListEmptyState
