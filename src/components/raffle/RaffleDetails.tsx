import { useFormContext } from 'react-hook-form'
import { AccordionCard, AccordionCardText } from 'components/ui'

import { NavigationFooter } from 'components/shared/navigation-footer'
import { RaffleFormStepsProps } from 'types/raffle/types'
import {
	TextAreaField,
	TextInputField,
	TokenInputField,
	DatePickerField,
	TimePickerField,
} from 'components/form'
import {
	ContentCard,
	ContentCardSubtitle,
	ContentCardTitle,
	ContentCardWrapper,
	FormWrapper,
} from './RaffleDetails.styled'
import { addDays, startOfDay } from 'utils/js/date'

interface Props {
	goNextStep: () => void
	goBackStep: () => void
}

export const RaffleDetails = ({ goNextStep, goBackStep }: Props) => {

	const terms: Array<string> = ["When a raffle is created, the NFT you have chosen will be transferred from your wallet into an escrow contract.","Raffles will proceed regardless if all tickets are sold or not.","The raffle should run for a minimum of 12 hours.","There is a 5% commission fee from the ticket sales.","There is an additional 1% commission fee that will be distributed to raffle randomness providers.","Your NFT will be returned if there's no ticket sales.","Raffles CANNOT be edited or cancelled once a ticket is sold.","We do not take responsibility for promoting or marketing the raffles."]

	const {
		getValues,
		register,
		setValue,

		formState: { isValid, errors },
	} = useFormContext<RaffleFormStepsProps>()

	return (
		<ContentCardWrapper>
			<ContentCard>
				<ContentCardTitle>{"These items will be included in the raffle."}</ContentCardTitle>
				<ContentCardSubtitle>
					{"Define the details of your raffle"}
				</ContentCardSubtitle>
				<FormWrapper>
					<div className='pt-2'>
						<div className='flex flex-col sm:flex-row gap-0 sm:gap-4'>
							<DatePickerField
								label={"End date"}
								id='endDate'
								value={getValues('endDate')}
								onChange={([date]) =>
									setValue('endDate', date, {
										shouldValidate: true,
									})
								}
								minDate={startOfDay(addDays(new Date(), 1))}
								fieldError={
									errors.endDate && errors?.endDate?.message
								}
								error={!!errors.endDate}
								placeholder={"DD/MM/YY"}
							/>

							<TimePickerField
								label={"End time"}
								help={"Time in local timezone"}
								id='endTime'
								value={getValues('endTime')}
								onChange={([date]) =>
									setValue('endTime', date, {
										shouldValidate: true,
									})
								}
								fieldError={
									errors.endTime && errors?.endTime?.message
								}
								error={!!errors.endTime}
								placeholder={"Enter time"}
							/>
						</div>

						<div className='flex flex-col sm:flex-row gap-0 sm:gap-4'>
							<TextInputField
								label={"Ticket supply"}
								id='ticketSupply'
								{...register('ticketSupply')}
								fieldError={
									errors.ticketSupply &&
									errors?.ticketSupply?.message
								}
								error={!!errors.ticketSupply}
								placeholder={"Enter ticket"}
							/>

							<TokenInputField
								label={"Ticket price"}
								id='ticketPrice'
								{...register('ticketPrice')}
								fieldError={
									errors.ticketPrice && errors.ticketPrice.message
								}
								error={!!errors.ticketPrice}
								placeholder={`Enter amount of ${getValues('ticketPriceCurrency')} per ticket`}
								tokenName={getValues('ticketPriceCurrency')}
							/>
						</div>

						<TextAreaField
							style={{ height: '128px' }}
							label={"Write a comment"}
							id='comment'
							{...register('comment')}
							fieldError={
								errors.comment && errors?.comment?.message
							}
							error={!!errors.comment}
							placeholder={""}
						/>
					</div>

					<AccordionCard title={"Terms & Conditions"}>
						<div className='flex flex-col pr-11 sm:pr-[63px]'>
							{terms.map((term, index) => (
								<AccordionCardText key={term}>{`${
									index + 1
								}. ${term}`}</AccordionCardText>
							))}
						</div>
					</AccordionCard>
				</FormWrapper>
			</ContentCard>

			{/* Footer Navigation Section */}
			<NavigationFooter
				goBackStep={goBackStep}
				goNextStep={goNextStep}
				isNextButtonDisabled={!isValid}
			/>
		</ContentCardWrapper>
	)
}
