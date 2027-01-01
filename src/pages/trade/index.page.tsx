import { useState } from 'react'
import { FormProvider, Resolver, SubmitHandler, useForm } from 'react-hook-form'
import { DevTool } from '@hookform/devtools'
import NiceModal from '@ebay/nice-modal-react'
import { yupResolver } from '@hookform/resolvers/yup'

import TradeBackgroundBlob from 'assets/images/TradeBackgroundBlob'
import TradeBackgroundLogo from 'assets/images/TradeBackgroundLogo'

import {
	ChooseVisibility,
	ConfirmListing,
	SelectNFTs,
	TradeDetails,
} from 'components/trade'

import { CREATE_TRADE_LISTING_FORM_STEPS } from 'constants/steps'
import { useStep } from 'hooks/react/useStep'

import * as ROUTES from 'constants/routes'
import useHeaderActions from 'hooks/useHeaderActions'
import { fromCreateTradeFormToBlockchain } from 'utils/mappers/fromCreateTradeFormToBlockchain'
import { TxReceipt } from 'services/blockchain/blockchain.interface'
import { TradesService } from 'services/api/tradesService'
import { ExitHeaderButton } from 'components/shared/header-actions/ExitHeaderButton'
import {
	ChooseVisibilityStepSchema,
	SelectNFTStepSchema,
	TradeDetailsStepSchema,
} from 'constants/validation-schemas/trade'
import { TradeFormStepsProps } from 'types'
import { P2PTradingContract } from 'services/blockchain'
import { TxBroadcastingModal } from 'components/shared'
import { LayoutContainer, Page } from 'components/layout'
import { MobileSteps, Steps } from 'components/ui'
import { getNetworkName } from 'utils/blockchain/terraUtils'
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

export default function Trade() {
	useHeaderActions(
		<ExitHeaderButton href={ROUTES.TRADE_LISTINGS} label='Exit Create Listing' />,
	)
	const [
		selectNFTsLabel,
		tradeDetailsLabel,
		chooseVisibilityLabel,
		confirmListingLabel,
	]: Array<string> = [
		'Select NFTs',
		'Trade Details',
		'Choose Visibility',
		'Confirm Listing',
	]
	const [step, { setStep, goToNextStep, goToPrevStep, canGoToNextStep }] =
		useStep(4)
	const [steps] = useState([
		{
			id: CREATE_TRADE_LISTING_FORM_STEPS.SELECT_NFTS,
			label: selectNFTsLabel,
		},
		{
			id: CREATE_TRADE_LISTING_FORM_STEPS.TRADE_DETAILS,
			label: tradeDetailsLabel,
		},
		{
			id: CREATE_TRADE_LISTING_FORM_STEPS.CHOOSE_VISIBILITY,
			label: chooseVisibilityLabel,
		},
		{
			id: CREATE_TRADE_LISTING_FORM_STEPS.CONFIRM_LISTING,
			label: confirmListingLabel,
		},
	])

	const getStepSchema = (currentStep: number) => {
		const formSchemas = {
			[CREATE_TRADE_LISTING_FORM_STEPS.SELECT_NFTS]: SelectNFTStepSchema,
			[CREATE_TRADE_LISTING_FORM_STEPS.TRADE_DETAILS]: TradeDetailsStepSchema,
			[CREATE_TRADE_LISTING_FORM_STEPS.CHOOSE_VISIBILITY]:
				ChooseVisibilityStepSchema,
		}

		return formSchemas[currentStep] ?? SelectNFTStepSchema
	}

	const formMethods = useForm<TradeFormStepsProps>({
		mode: 'onChange',
		resolver: yupResolver(
			getStepSchema(step),
		) as unknown as Resolver<TradeFormStepsProps>,
		defaultValues: {
			selectedNFTs: [],
			collections: [],
			tokenName: 'Luna',
			isSuccessScreen: false,
		},
	})

	const onSubmit: SubmitHandler<TradeFormStepsProps> = async values => {
		const data: {
			action: string
			tradeId: string
			trader: string
		} & TxReceipt = await NiceModal.show(TxBroadcastingModal, {
			transactionAction: P2PTradingContract.listTradeOffers(
				fromCreateTradeFormToBlockchain(values),
			),
			closeOnFinish: true,
		})

		if (data) {
			const { tradeId, txTerraFinderUrl } = data

			const origin =
				typeof window !== 'undefined' && window.location.origin
					? window.location.origin
					: ''
			formMethods.setValue(
				'tradeDetailsUrl',
				`${origin}${ROUTES.TRADE_LISTING_DETAILS}?tradeId=${tradeId}`,
			)
			formMethods.setValue('terraFinderUrl', txTerraFinderUrl)
			formMethods.setValue('isSuccessScreen', true)

			// NOTE: backend is doing refetch on it's own,over sockets, but trigger for safety
			await TradesService.getTrade(getNetworkName(), tradeId)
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
							<HeaderTitle>Trade NFTs</HeaderTitle>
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
								{step === CREATE_TRADE_LISTING_FORM_STEPS.SELECT_NFTS && (
									<SelectNFTs goBackStep={goToPrevStep} goNextStep={goToNextStep} />
								)}
								{/* STEP 2 */}
								{step === CREATE_TRADE_LISTING_FORM_STEPS.TRADE_DETAILS && (
									<TradeDetails goNextStep={goToNextStep} goBackStep={goToPrevStep} />
								)}
								{/* STEP 3 */}
								{step === CREATE_TRADE_LISTING_FORM_STEPS.CHOOSE_VISIBILITY && (
									<ChooseVisibility
										goNextStep={goToNextStep}
										goBackStep={goToPrevStep}
									/>
								)}
								{/* STEP 4 */}
								{step === CREATE_TRADE_LISTING_FORM_STEPS.CONFIRM_LISTING && (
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
