
import { Button } from 'components/ui'

interface Props {
	goBackStep: () => void
	goNextStep: () => void
	isNextButtonDisabled?: boolean
	isBackButtonDisabled?: boolean
	canGoToNextStep?: boolean
}

const NavigationFooter = ({
	goBackStep,
	goNextStep,
	isNextButtonDisabled = false,
	isBackButtonDisabled = false,
	canGoToNextStep = true,
}: Props) => {

	return (
		<div className='flex justify-between py-3'>
			<Button
				onClick={() => goBackStep()}
				variant='secondary'
				disabled={isBackButtonDisabled}
			>
				{"Previous Step"}
			</Button>
			<Button
				type={canGoToNextStep ? 'button' : 'submit'}
				variant='gradient'
				onClick={() => goNextStep()}
				disabled={isNextButtonDisabled}
			>
				{"Save & Continue"}
			</Button>
		</div>
	)
}


export default NavigationFooter
