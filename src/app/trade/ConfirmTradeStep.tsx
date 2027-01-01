import { ReactNode } from 'react'
import { useFormContext } from 'react-hook-form'

import { PrivateIcon } from 'assets/icons/mixed/PrivateIcon'
import { PublicIcon } from 'assets/icons/mixed/PublicIcon'
import { ConfirmComment } from 'modules/create-flow/ConfirmComment'
import { ConfirmNFTs } from 'modules/create-flow/ConfirmNFTs'
import { ConfirmSection } from 'modules/create-flow/ConfirmSection'
import { ConfirmValues } from 'modules/create-flow/ConfirmValues'
import { CONFIRM_SUBTITLE, DETAILS_STEP } from 'modules/create-flow/constants'
import { StepCard } from 'modules/create-flow/StepCard'
import { VISIBILITY_TYPE } from 'modules/trades/constants'
import { TradeFormValues } from 'modules/trades/types'
import { getWishLabels } from './getWishLabels'

const VISIBILITY_STEP = 3

const VISIBILITY_CHIP_CLASS =
	'flex items-center gap-2 border-0 border-dark500 bg-dark100 px-3 py-1.5 text-center text-base font-medium leading-6 text-gray1000 shadow-[0px_1px_3px_rgba(0,0,0,0.1)] sm:border'

interface VisibilityChipProps {
	icon: ReactNode
	label: string
	/** Who can see the listing. */
	audience: string
}

const VisibilityChip = ({ icon, label, audience }: VisibilityChipProps) => (
	<div className='flex gap-0.5 sm:gap-0'>
		<div className={`${VISIBILITY_CHIP_CLASS} rounded-l-card md:rounded-l-full`}>
			{icon}
			{label}
		</div>
		<div
			className={`${VISIBILITY_CHIP_CLASS} -ml-px break-all rounded-r-card md:rounded-r-full`}
		>
			{audience}
		</div>
	</div>
)

type VisibilityProps = Pick<TradeFormValues, 'visibilityType' | 'walletAddress'>

const Visibility = ({ visibilityType, walletAddress }: VisibilityProps) => (
	<ConfirmSection title='Trade visibility' editStep={VISIBILITY_STEP}>
		{visibilityType === VISIBILITY_TYPE.PUBLIC ? (
			<VisibilityChip
				icon={<PublicIcon />}
				label='Public'
				audience='Everyone will see this listing'
			/>
		) : (
			<VisibilityChip
				icon={<PrivateIcon />}
				label='Private'
				audience={walletAddress}
			/>
		)}
	</ConfirmSection>
)

export const ConfirmTradeStep = () => {
	const { getValues } = useFormContext<TradeFormValues>()
	const values = getValues()

	return (
		<StepCard
			title='Let’s double check everything looks good'
			subtitle={CONFIRM_SUBTITLE}
		>
			<ConfirmNFTs title='What you’re offering' />
			<ConfirmValues
				isGrowing
				title='What you’re looking for'
				editStep={DETAILS_STEP}
				values={getWishLabels(values).map(label => ({ label }))}
				emptyText='Any offer'
			/>
			<ConfirmComment comment={values.comment} />
			<Visibility
				visibilityType={values.visibilityType}
				walletAddress={values.walletAddress}
			/>
		</StepCard>
	)
}
