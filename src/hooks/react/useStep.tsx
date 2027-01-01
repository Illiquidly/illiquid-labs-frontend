import { Dispatch, SetStateAction, useCallback, useMemo, useState } from 'react'

interface Helpers {
	goToNextStep: () => void
	goToPrevStep: () => void
	reset: () => void
	canGoToNextStep: boolean
	canGoToPrevStep: boolean
	setStep: Dispatch<SetStateAction<number>>
}

type SetStepCallback = (step: number | ((step: number) => number)) => void

const FIRST_STEP = 1

/** Steps through a 1-based wizard, rejecting values outside `[1, maxStep]`. */
export function useStep(maxStep: number): [number, Helpers] {
	const [currentStep, setCurrentStep] = useState(FIRST_STEP)

	const canGoToNextStep = useMemo(
		() => currentStep + 1 <= maxStep,
		[currentStep, maxStep],
	)

	const canGoToPrevStep = useMemo(
		() => currentStep - 1 >= FIRST_STEP,
		[currentStep],
	)

	const setStep = useCallback<SetStepCallback>(
		step => {
			setCurrentStep(previousStep => {
				const nextStep = typeof step === 'function' ? step(previousStep) : step
				const isValidStep = nextStep >= FIRST_STEP && nextStep <= maxStep

				if (!isValidStep) {
					throw new Error('Step not valid')
				}

				return nextStep
			})
		},
		[maxStep],
	)

	const goToNextStep = useCallback(() => {
		if (!canGoToNextStep) {
			return
		}

		setCurrentStep(step => step + 1)
	}, [canGoToNextStep])

	const goToPrevStep = useCallback(() => {
		if (!canGoToPrevStep) {
			return
		}

		setCurrentStep(step => step - 1)
	}, [canGoToPrevStep])

	const reset = useCallback(() => {
		setCurrentStep(FIRST_STEP)
	}, [])

	return [
		currentStep,
		{
			goToNextStep,
			goToPrevStep,
			canGoToNextStep,
			canGoToPrevStep,
			setStep,
			reset,
		},
	]
}
