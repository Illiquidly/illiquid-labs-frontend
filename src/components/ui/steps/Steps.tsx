import { CheckLineIcon } from 'assets/icons/24pt'
import { cn } from 'utils/cn'

type Step = {
	id: number
	label: string
}
interface StepsProps {
	steps: Step[]
	currentStep: number
}

export default function Steps({ steps, currentStep }: StepsProps) {
	return (
		<div className='flex flex-1 flex-col overflow-hidden rounded-button border border-dark500'>
			{steps.map(({ id, label }) => (
				<div
					key={id}
					className='flex items-center bg-secondary500 px-3 py-4 mb-0.5 last:mb-0'
				>
					<div className='flex items-center mr-3'>
						<div
							className={cn(
								'flex items-center justify-center rounded-full p-1 w-8 h-8',
								currentStep >= id ? 'bg-primary100' : 'bg-dark100',
							)}
						>
							{currentStep >= id && <CheckLineIcon />}
						</div>
					</div>
					<span
						className={cn(
							'text-base leading-6 font-semibold',
							currentStep >= id ? 'text-gray1000' : 'text-secondary200',
						)}
					>
						{label}
					</span>
				</div>
			))}
		</div>
	)
}
