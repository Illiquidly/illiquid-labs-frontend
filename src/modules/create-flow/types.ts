import { ReactNode } from 'react'
import { DefaultValues, FieldValues } from 'react-hook-form'
import { AnyObjectSchema } from 'yup'

export interface FlowStep {
	label: string
	/** Rules for the fields of this step only, so later steps can still be empty. */
	schema?: AnyObjectSchema
	render: () => ReactNode
}

/** Texts of the success screen. */
export interface FlowSuccess {
	message: string
	restartLabel: string
	/** Link to the new listing. Left out when there is nothing to link to. */
	listing?: { label: string; shareText: string }
}

/** Everything about a flow that is known before it starts. */
export interface Flow<Values extends FieldValues> {
	title: string
	steps: FlowStep[]
	defaultValues: DefaultValues<Values>
	success: FlowSuccess
}

/** What the transaction of a finished flow made. */
export interface FlowResult {
	transactionUrl: string
	/** Page of the new listing on this site. */
	listingPath?: string
}
