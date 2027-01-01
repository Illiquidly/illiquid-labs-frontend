import { useFormContext } from 'react-hook-form'

import { WalletIcon } from 'assets/icons/mixed/WalletIcon'
import { TextAreaField } from 'components/form/TextAreaField'
import { TokenField } from 'components/form/TokenField'
import { ReviewOfferButton } from 'modules/offers/ReviewOfferButton'
import { TradeCounterFormValues } from 'modules/trades/types'
import { useAddress } from 'modules/wallet/useAddress'
import { OfferedNFTs } from './OfferedNFTs'

/** Wallet the offer is made from. */
const OfferWallet = () => {
	const myAddress = useAddress()

	return (
		<div className='w-full rounded-button bg-dark400 p-3 text-xs leading-4'>
			<div className='mb-1 font-semibold uppercase tracking-[-0.02em] text-gray700'>
				You offer as
			</div>
			<div className='flex items-center overflow-hidden font-bold text-gray1000'>
				<WalletIcon width='20px' height='20px' color='#FFFFFF' />
				<div className='ml-2 flex-1'>{myAddress}</div>
			</div>
		</div>
	)
}

const TokenAndComment = () => {
	const { getValues } = useFormContext<TradeCounterFormValues>()
	const tokenName = getValues('tokenName')

	return (
		<div>
			<TokenField
				name='tokenAmount'
				label='Token I’d like to offer'
				placeholder={`Enter amount for ${tokenName}`}
				tokenName={tokenName}
			/>
			<TextAreaField
				name='comment'
				label='Write a comment'
				placeholder='Enter text'
			/>
		</div>
	)
}

/** NFTs and tokens the user offers for a trade. */
export const CounterOfferForm = () => (
	<div className='flex flex-1 flex-col gap-4 rounded-lg border border-dark500 bg-dark300 p-3 shadow-small'>
		<OfferWallet />
		<OfferedNFTs />
		<TokenAndComment />
		<ReviewOfferButton />
	</div>
)
