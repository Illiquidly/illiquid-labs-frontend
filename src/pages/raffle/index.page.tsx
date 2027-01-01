import { useState } from 'react'
import NiceModal from '@ebay/nice-modal-react'
import { yupResolver } from '@hookform/resolvers/yup'
import { DevTool } from '@hookform/devtools'
import { FormProvider, Resolver, SubmitHandler, useForm } from 'react-hook-form'

import TradeBackgroundBlob from 'assets/images/TradeBackgroundBlob'
import TradeBackgroundLogo from 'assets/images/TradeBackgroundLogo'

import { ConfirmListing, RaffleDetails, SelectNFTs } from 'components/raffle'

import { CREATE_RAFFLE_LISTING_FORM_STEPS } from 'constants/steps'
import { useStep } from 'hooks/react/useStep'

import * as ROUTES from 'constants/routes'
import useHeaderActions from 'hooks/useHeaderActions'
import { TxReceipt } from 'services/blockchain/blockchain.interface'
import { ExitHeaderButton } from 'components/shared/header-actions/ExitHeaderButton'
import {
	RaffleDetailsStepSchema,
	RafflesSelectNFTStepSchema,
} from 'constants/validation-schemas/raffle'
import { RaffleFormStepsProps } from 'types/raffle/types'
import { RafflesContract } from 'services/blockchain'
import { RafflesService } from 'services/api/rafflesService'
import { TxBroadcastingModal } from 'components/shared'
import { LayoutContainer, Page } from 'components/layout'
import { MobileSteps, Steps } from 'components/ui'
import { getNetworkName } from 'utils/blockchain/terraUtils'
import { combineDateAndTime, diffSeconds } from 'utils/js/date'
import {
	BodyContainer,
	Container,
	HeaderContainer,
	HeaderSubtitleContainer,
	HeaderTitle,
	HeaderTitleContainer,
	MobileStepsWrapper,
	StepsWrapper,
	CreateListingBackgroundBlobContainer,
	CreateListingBackgroundLogoContainer,
} from 'components/create-listing'

export default function Raffle() {
	const networkName = getNetworkName()
	useHeaderActions(
		<ExitHeaderButton
			href={ROUTES.RAFFLE_LISTINGS}
			label='Exit Create Listing'
		/>,
	)
	const [
		selectNFTsLabel,
		raffleDetailsLabel,
		confirmRaffleLabel,
	]: Array<string> = ['Select NFTs', 'Raffle Details', 'Confirm Raffle']
	const [step, { setStep, goToNextStep, goToPrevStep, canGoToNextStep }] =
		useStep(3)
	const [steps] = useState([
		{
			id: CREATE_RAFFLE_LISTING_FORM_STEPS.SELECT_NFTS,
			label: selectNFTsLabel,
		},
		{
			id: CREATE_RAFFLE_LISTING_FORM_STEPS.RAFFLE_DETAILS,
			label: raffleDetailsLabel,
		},
		{
			id: CREATE_RAFFLE_LISTING_FORM_STEPS.CONFIRM_RAFFLE,
			label: confirmRaffleLabel,
		},
	])

	const getStepSchema = (currentStep: number) => {
		const formSchemas = {
			[CREATE_RAFFLE_LISTING_FORM_STEPS.SELECT_NFTS]: RafflesSelectNFTStepSchema,
			[CREATE_RAFFLE_LISTING_FORM_STEPS.RAFFLE_DETAILS]: RaffleDetailsStepSchema,
		}

		return formSchemas[currentStep] ?? RafflesSelectNFTStepSchema
	}

	const formMethods = useForm<RaffleFormStepsProps>({
		mode: 'onChange',
		resolver: yupResolver(
			getStepSchema(step),
		) as unknown as Resolver<RaffleFormStepsProps>,
		defaultValues: {
			selectedNFTs: [],
			isSuccessScreen: false,
			ticketPriceCurrency: 'Luna',
		},
	})

	const onSubmit: SubmitHandler<RaffleFormStepsProps> = async ({
		selectedNFTs,
		ticketPrice,
		coverNFT,
		ticketSupply,
		endDate,
		endTime,
		comment,
	}) => {
		const now = new Date()
		const end = combineDateAndTime(endDate, endTime)
		const duration = diffSeconds(end, now)

		const data: {
			action: string
			raffleId: string
		} & TxReceipt = await NiceModal.show(TxBroadcastingModal, {
			transactionAction: RafflesContract.createRaffleListing(
				selectedNFTs,
				ticketPrice,
				{
					rafflePreview: selectedNFTs.findIndex(
						nft =>
							`${coverNFT.collectionAddress}_${coverNFT.tokenId}` ===
							`${nft.collectionAddress}_${nft.tokenId}`,
					),
					maxParticipantNumber: +ticketSupply,
					raffleDuration: Math.floor(duration),
					comment,
				},
			),
			closeOnFinish: true,
		})

		if (data) {
			const { raffleId, txTerraFinderUrl } = data

			const origin =
				typeof window !== 'undefined' && window.location.origin
					? window.location.origin
					: ''
			formMethods.setValue(
				'raffleDetailsUrl',
				`${origin}${ROUTES.RAFFLE_LISTING_DETAILS}?raffleId=${raffleId}`,
			)
			formMethods.setValue('terraFinderUrl', txTerraFinderUrl)
			formMethods.setValue('isSuccessScreen', true)

			// NOTE: backend is doing refetch on it's own,over sockets, but trigger for safety
			await RafflesService.getRaffle(networkName, raffleId)
		}
	}

	return (
		<Page title='Illiquid Labs | NFT Infrastructure'>
			<LayoutContainer>
				<CreateListingBackgroundLogoContainer>
					<TradeBackgroundLogo />
				</CreateListingBackgroundLogoContainer>
				<CreateListingBackgroundBlobContainer>
					<TradeBackgroundBlob />
				</CreateListingBackgroundBlobContainer>
				<Container>
					<HeaderContainer>
						<HeaderTitleContainer>
							<HeaderTitle>Raffle NFTs</HeaderTitle>
						</HeaderTitleContainer>
						{/* Only Mobile And Tablet */}
						<HeaderSubtitleContainer>
							<span className='text-gray1000 text-base font-bold leading-6'>
								{`${step}/${steps.length}`}
							</span>
						</HeaderSubtitleContainer>
					</HeaderContainer>

					{/* FORM STARTS HERE */}
					<FormProvider {...formMethods}>
						<form onSubmit={formMethods.handleSubmit(onSubmit)}>
							<BodyContainer>
								{/* Only on Mobile and Tablet */}
								<MobileStepsWrapper>
									<MobileSteps steps={steps} currentStep={step} />
								</MobileStepsWrapper>

								{/* Only on Laptop and Desktop */}
								<StepsWrapper>
									<Steps steps={steps} currentStep={step} />
								</StepsWrapper>

								{/* STEP 1 */}
								{step === CREATE_RAFFLE_LISTING_FORM_STEPS.SELECT_NFTS && (
									<SelectNFTs goBackStep={goToPrevStep} goNextStep={goToNextStep} />
								)}
								{/* STEP 2 */}
								{step === CREATE_RAFFLE_LISTING_FORM_STEPS.RAFFLE_DETAILS && (
									<RaffleDetails goNextStep={goToNextStep} goBackStep={goToPrevStep} />
								)}
								{/* STEP 3 */}
								{step === CREATE_RAFFLE_LISTING_FORM_STEPS.CONFIRM_RAFFLE && (
									<ConfirmListing
										canGoToNextStep={canGoToNextStep}
										goBackStep={goToPrevStep}
										setStep={setStep}
									/>
								)}
							</BodyContainer>
						</form>
					</FormProvider>
				</Container>
				<DevTool control={formMethods.control} />
			</LayoutContainer>
		</Page>
	)
}
