import { CheckLineIcon } from 'assets/icons/24pt/CheckLineIcon'
import { cn } from 'utils/cn'
import { FIRST_STEP } from './constants'

interface StepLabelProps {
	label: string
	isReached: boolean
}

const StepLabel = ({ label, isReached }: StepLabelProps) => (
	<>
		<div
			className={cn(
				'mr-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-full p-1',
				isReached ? 'bg-primary100' : 'bg-dark100',
			)}
		>
			{isReached && <CheckLineIcon />}
		</div>
		<span
			className={cn(
				'text-base font-semibold leading-6',
				isReached ? 'text-gray1000' : 'text-secondary200',
			)}
		>
			{label}
		</span>
	</>
)

interface Props {
	labels: string[]
	currentStep: number
}

/** Progress bar with only the current step written out. */
const MobileSteps = ({ labels, currentStep }: Props) => (
	<div className='mb-3 flex flex-col sm:mb-8 md:hidden'>
		<div className='mb-3 flex'>
			{labels.map((label, index) => (
				<div
					key={label}
					className={cn(
						'mr-2.5 h-3 flex-1 select-none rounded-button last:mr-0',
						currentStep >= index + FIRST_STEP ? 'bg-primary100' : 'bg-dark200',
					)}
				/>
			))}
		</div>
		<div className='flex flex-1 items-center rounded-button border border-dark500 bg-dark300 px-3 py-4 shadow-small'>
			<StepLabel isReached label={labels[currentStep - FIRST_STEP]} />
		</div>
	</div>
)

const DesktopSteps = ({ labels, currentStep }: Props) => (
	<div className='mr-8 hidden max-w-[244px] flex-1 items-start md:flex'>
		<div className='flex flex-1 flex-col overflow-hidden rounded-button border border-dark500'>
			{labels.map((label, index) => (
				<div
					key={label}
					aria-current={currentStep === index + FIRST_STEP ? 'step' : undefined}
					className='mb-0.5 flex items-center bg-secondary500 px-3 py-4 last:mb-0'
				>
					<StepLabel label={label} isReached={currentStep >= index + FIRST_STEP} />
				</div>
			))}
		</div>
	</div>
)

/** Steps of a flow. The ones up to the current step are shown as done. */
export const Steps = ({ labels, currentStep }: Props) => (
	<>
		<MobileSteps labels={labels} currentStep={currentStep} />
		<DesktopSteps labels={labels} currentStep={currentStep} />
	</>
)
