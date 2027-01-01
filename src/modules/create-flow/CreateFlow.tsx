import { FieldValues, FormProvider } from 'react-hook-form'

import { TradeBackgroundBlob } from 'assets/images/TradeBackgroundBlob'
import { TradeBackgroundLogo } from 'assets/images/TradeBackgroundLogo'
import { LayoutContainer } from 'components/layout/LayoutContainer'
import { FIRST_STEP } from './constants'
import { FlowContext } from './flowContext'
import { Steps } from './Steps'
import { SuccessScreen } from './SuccessScreen'
import { Flow, FlowResult } from './types'
import { useCreateFlow } from './useCreateFlow'

const Background = () => (
	<>
		<div className='absolute left-[-84px] top-[100px] z-background hidden lg:block'>
			<TradeBackgroundLogo />
		</div>
		<div className='absolute right-[-72px] top-0 z-background hidden lg:block'>
			<TradeBackgroundBlob />
		</div>
	</>
)

interface TitleBarProps {
	title: string
	step: number
	stepCount: number
}

const TitleBar = ({ title, step, stepCount }: TitleBarProps) => (
	<div className='mb-4 flex h-12 md:mb-6 md:items-center'>
		<h1 className='m-0 text-2xl font-bold text-gray1000 sm:text-[34px]'>
			{title}
		</h1>
		<span className='ml-auto self-center text-base font-bold leading-6 text-gray1000 md:hidden'>
			{`${step}/${stepCount}`}
		</span>
	</div>
)

interface Props<Values extends FieldValues> {
	flow: Flow<Values>
	/** Sends the transaction. Runs on the last step. */
	onSubmit: (values: Values) => Promise<FlowResult>
}

/** Step-by-step form for creating a listing or sending NFTs, followed by a success screen. */
export const CreateFlow = <Values extends FieldValues>({
	flow,
	onSubmit,
}: Props<Values>) => {
	const { formMethods, step, result, handleSubmit, restart, goBack, goToStep } =
		useCreateFlow(flow, onSubmit)

	return (
		<LayoutContainer>
			<Background />

			<div className='mx-auto flex w-full max-w-[976px] flex-1 flex-col py-3 sm:py-8'>
				<TitleBar title={flow.title} step={step} stepCount={flow.steps.length} />

				<FormProvider {...formMethods}>
					<form className='flex flex-col pb-12 md:flex-row' onSubmit={handleSubmit}>
						<Steps labels={flow.steps.map(({ label }) => label)} currentStep={step} />

						<FlowContext value={{ step, goBack, goToStep }}>
							<div className='min-w-0 flex-1'>
								{result ? (
									<SuccessScreen
										success={flow.success}
										result={result}
										onRestart={restart}
									/>
								) : (
									flow.steps[step - FIRST_STEP].render()
								)}
							</div>
						</FlowContext>
					</form>
				</FormProvider>
			</div>
		</LayoutContainer>
	)
}
