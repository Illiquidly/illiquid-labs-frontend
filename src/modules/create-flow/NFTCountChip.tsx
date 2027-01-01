import { pluralize } from 'utils/js/pluralize'

interface Props {
	count: number
}

export const NFTCountChip = ({ count }: Props) => (
	<span className='ml-1 inline-block rounded-full bg-[rgba(45,115,255,0.4)] px-3 py-0.5 text-base leading-6 text-natural50'>
		{pluralize(count, 'NFT')}
	</span>
)
