import { SelectNFTs as CreateListingSelectNFTs } from 'components/create-listing/SelectNFTs'

interface Props {
	goNextStep: () => void
	goBackStep: () => void
}

/** Raffle create-listing NFT selection step. */
export const SelectNFTs = ({ goNextStep, goBackStep }: Props) => (
	<CreateListingSelectNFTs
		goNextStep={goNextStep}
		goBackStep={goBackStep}
		listingType='raffle'
		addNFTsButtonLabel='Add NFTs to Raffle'
	/>
)
