import { SelectNFTs as CreateListingSelectNFTs } from 'components/create-listing/SelectNFTs'

interface SelectNFTProps {
	goNextStep: () => void
	goBackStep: () => void
}

/** Loan create-listing NFT selection step. */
export const SelectNFTs = ({ goNextStep, goBackStep }: SelectNFTProps) => (
	<CreateListingSelectNFTs
		goNextStep={goNextStep}
		goBackStep={goBackStep}
		translationNamespace='loan'
		addNFTsButtonLabel='common:add-nfts-to-loan'
	/>
)
