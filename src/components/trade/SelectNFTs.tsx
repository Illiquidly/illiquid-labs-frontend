import { SelectNFTs as CreateListingSelectNFTs } from 'components/create-listing/SelectNFTs'

interface Props {
	goNextStep: () => void
	goBackStep: () => void
}

/** Trade create-listing NFT selection step. */
export const SelectNFTs = ({ goNextStep, goBackStep }: Props) => (
	<CreateListingSelectNFTs
		goNextStep={goNextStep}
		goBackStep={goBackStep}
		translationNamespace='trade'
		addNFTsButtonLabel='common:add-nfts-to-trade'
	/>
)
