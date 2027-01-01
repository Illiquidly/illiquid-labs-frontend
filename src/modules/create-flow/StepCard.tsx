import { ReactNode } from 'react'

import { Button } from 'components/ui/button/Button'
import { cn } from 'utils/cn'
import { FIRST_STEP } from './constants'
import { useFlow } from './flowContext'

interface StepHeaderProps {
	title: ReactNode
	subtitle: string
	/** Control next to the title. Leaves no room around the title and subtitle. */
	action?: ReactNode
}

const StepHeader = ({ title, subtitle, action }: StepHeaderProps) => (
	<div className='flex flex-col sm:flex-row sm:justify-between'>
		<div className='flex flex-col'>
			<h2
				className={cn(
					'text-xl font-semibold leading-8 text-natural50',
					action ? 'm-0' : 'my-5',
				)}
			>
				{title}
			</h2>
			<p
				className={cn(
					'pb-4 pt-0.5 text-sm leading-5 text-gray700',
					action ? 'm-0' : 'my-3.5',
				)}
			>
				{subtitle}
			</p>
		</div>
		{action}
	</div>
)

interface StepButtonsProps {
	isNextDisabled: boolean
}

const StepButtons = ({ isNextDisabled }: StepButtonsProps) => {
	const { step, goBack } = useFlow()

	return (
		<div className='flex justify-between py-3'>
			<Button onClick={goBack} variant='secondary' disabled={step === FIRST_STEP}>
				Previous Step
			</Button>
			<Button type='submit' variant='gradient' disabled={isNextDisabled}>
				{'Save & Continue'}
			</Button>
		</div>
	)
}

interface Props extends StepHeaderProps {
	isNextDisabled?: boolean
	/** Drops the minimum height, for steps with little content. */
	isCompact?: boolean
	children: ReactNode
}

/** Card of one step, with the buttons to the previous and next step below it. */
export const StepCard = ({
	title,
	subtitle,
	action,
	isNextDisabled = false,
	isCompact = false,
	children,
}: Props) => (
	<>
		<div
			className={cn(
				'flex flex-col rounded-modal border border-dark500 bg-dark300 p-4 shadow-small md:p-6',
				!isCompact && 'lg:min-h-[393px]',
			)}
		>
			<StepHeader title={title} subtitle={subtitle} action={action} />
			{children}
		</div>
		<StepButtons isNextDisabled={isNextDisabled} />
	</>
)
