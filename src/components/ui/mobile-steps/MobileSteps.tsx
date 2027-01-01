import { CheckLineIcon } from 'assets/icons/24pt'
import React from 'react'
import { cn } from 'utils/cn'
import Card from '../card/Card'

type Step = {
	id: number
	label: string
}
export interface MobileStepsProps {
	steps: Step[]
	currentStep: number
}

function MobileSteps({ steps, currentStep }: MobileStepsProps) {
	const stepLabel = React.useMemo(
		() => [...steps].find(x => x.id === currentStep)?.label,
		[steps, currentStep]
	)

	return (
		<div className='flex flex-col'>
			<div className='flex mb-[13px]'>
				{steps.map(({ id }) => (
					<div
						key={id}
						className={cn(
							'flex-1 select-none rounded-button mr-2.5 last:mr-0 h-3',
							currentStep >= id ? 'bg-primary100' : 'bg-dark200'
						)}
					/>
				))}
			</div>
			<Card className='p-[16px_12px]'>
				<div className='flex items-center'>
					<div className='flex items-center mr-3'>
						<div className='flex items-center justify-center bg-primary100 rounded-full p-1 w-8 h-8'>
							<CheckLineIcon fill='#F9FAFB' />
						</div>
					</div>
					<span className='text-base leading-6 font-semibold text-gray1000'>
						{stepLabel}
					</span>
				</div>
			</Card>
		</div>
	)
}

export default MobileSteps
