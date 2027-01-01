import { createContext, use } from 'react'

interface FlowState {
	step: number
	goBack: () => void
	goToStep: (step: number) => void
}

export const FlowContext = createContext<FlowState | null>(null)

/** Current step of the surrounding `CreateFlow`, and ways to move between steps. */
export const useFlow = () => {
	const flow = use(FlowContext)

	if (!flow) {
		throw new Error('useFlow must be used inside CreateFlow')
	}

	return flow
}
