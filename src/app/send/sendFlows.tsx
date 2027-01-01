import { useFormContext } from 'react-hook-form'

import { TextAreaField } from 'components/form/TextAreaField'
import { TextField } from 'components/form/TextField'
import { ConfirmComment } from 'modules/create-flow/ConfirmComment'
import { ConfirmNFTs } from 'modules/create-flow/ConfirmNFTs'
import { ConfirmSection } from 'modules/create-flow/ConfirmSection'
import { ConfirmValues } from 'modules/create-flow/ConfirmValues'
import {
	CONFIRM_SUBTITLE,
	DETAILS_STEP,
	FIRST_STEP,
} from 'modules/create-flow/constants'
import { SelectNFTsStep } from 'modules/create-flow/SelectNFTsStep'
import { StepCard } from 'modules/create-flow/StepCard'
import { Flow } from 'modules/create-flow/types'
import { SEND_TYPE } from 'modules/transfers/sendTypes'
import { AirdropRecipientsStep } from './AirdropRecipientsStep'
import { AirdropStep } from './AirdropStep'
import { SELECT_LABEL, SELECT_QUESTION, SEND_DETAILS_COPY } from './constants'
import { RecipientTable } from './RecipientTable'
import {
	SendAirdropDetailsSchema,
	SendMultiSendRecipientSchema,
	SendSelectNFTStepSchema,
} from './sendSchema'
import { SendFormValues } from './types'

const CONFIRM_TITLE = 'Confirm Send'
const CONFIRM_NFTS_TITLE = 'What you’re sending'

/** One wallet receives every NFT. */
const MultisendRecipientStep = () => {
	const {
		formState: { isValid },
	} = useFormContext<SendFormValues>()

	return (
		<StepCard
			isCompact
			title={SEND_DETAILS_COPY.title}
			subtitle={SEND_DETAILS_COPY.subtitle}
			isNextDisabled={!isValid}
		>
			<div className='pt-2'>
				<TextField
					name='recipient'
					label='Recipient'
					placeholder='Enter recipient address'
				/>
				<TextAreaField name='memo' label='Write a comment' />
			</div>
		</StepCard>
	)
}

const ConfirmMultisendStep = () => {
	const { getValues } = useFormContext<SendFormValues>()
	const { memo, recipient } = getValues()

	return (
		<StepCard isCompact title={CONFIRM_TITLE} subtitle={CONFIRM_SUBTITLE}>
			<ConfirmNFTs title={CONFIRM_NFTS_TITLE} hasCover={false} />
			<ConfirmComment comment={memo} />
			<ConfirmValues
				title='Recipient'
				editStep={DETAILS_STEP}
				values={[{ label: `"${recipient}"` }]}
			/>
		</StepCard>
	)
}

const ConfirmAirdropStep = () => {
	const { getValues } = useFormContext<SendFormValues>()
	const { memo, selectedNFTs } = getValues()

	return (
		<StepCard isCompact title={CONFIRM_TITLE} subtitle={CONFIRM_SUBTITLE}>
			<ConfirmSection title={CONFIRM_NFTS_TITLE} editStep={FIRST_STEP}>
				<RecipientTable nfts={selectedNFTs} />
			</ConfirmSection>
			<ConfirmComment comment={memo} />
		</StepCard>
	)
}

/** The same for both kinds of sending. */
const SHARED_FLOW = {
	defaultValues: { selectedNFTs: [], memo: '' },
	success: {
		message: 'Your Send has been successfully executed!',
		restartLabel: 'Send Another',
	},
}

export const FLOW_BY_SEND_TYPE: Record<SEND_TYPE, Flow<SendFormValues>> = {
	[SEND_TYPE.MULTISEND]: {
		...SHARED_FLOW,
		title: 'Multisend NFTs',
		steps: [
			{
				label: 'Select NFTs',
				schema: SendSelectNFTStepSchema,
				render: () => (
					<SelectNFTsStep
						question={SELECT_QUESTION}
						description='These items will be included in the send transaction'
						submitLabel={SELECT_LABEL}
						hasCover={false}
					/>
				),
			},
			{
				label: 'Recipient Details',
				schema: SendMultiSendRecipientSchema,
				render: () => <MultisendRecipientStep />,
			},
			{ label: 'Confirm', render: () => <ConfirmMultisendStep /> },
		],
	},
	[SEND_TYPE.AIRDROP]: {
		...SHARED_FLOW,
		title: 'Airdrop NFTs',
		steps: [
			{
				label: 'Airdrop Details',
				schema: SendSelectNFTStepSchema,
				render: () => <AirdropStep />,
			},
			{
				label: 'Recipient Details',
				schema: SendAirdropDetailsSchema,
				render: () => <AirdropRecipientsStep />,
			},
			{ label: 'Confirm', render: () => <ConfirmAirdropStep /> },
		],
	},
}
