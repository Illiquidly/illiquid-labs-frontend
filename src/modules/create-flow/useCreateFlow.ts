import { yupResolver } from '@hookform/resolvers/yup'
import { useState } from 'react'
import { FieldValues, Resolver, useForm } from 'react-hook-form'

import { FIRST_STEP } from './constants'
import { Flow, FlowResult } from './types'

/** Form and current step of a `CreateFlow`. Each step is validated before the next one opens. */
export const useCreateFlow = <Values extends FieldValues>(
	{ steps, defaultValues }: Flow<Values>,
	onSubmit: (values: Values) => Promise<FlowResult>,
) => {
	const [step, setStep] = useState(FIRST_STEP)
	const [result, setResult] = useState<FlowResult>()
	const { schema } = steps[step - FIRST_STEP]
	const isLastStep = step === steps.length

	const formMethods = useForm<Values>({
		mode: 'onChange',
		// A schema only knows the fields of its own step, not all of `Values`.
		resolver: schema && (yupResolver(schema) as unknown as Resolver<Values>),
		defaultValues,
	})

	const submitStep = async (values: Values) => {
		if (!isLastStep) {
			setStep(step + 1)
			return
		}

		setResult(await onSubmit(values))
	}

	const restart = () => {
		formMethods.reset()
		setResult(undefined)
		setStep(FIRST_STEP)
	}

	return {
		formMethods,
		step,
		result,
		handleSubmit: formMethods.handleSubmit(submitStep),
		restart,
		goBack: () => setStep(step - 1),
		goToStep: setStep,
	}
}
