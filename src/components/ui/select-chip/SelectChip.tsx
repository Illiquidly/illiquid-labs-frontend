import { ModalCloseIcon } from 'assets/icons/modal'

interface SelectChipProps {
	text: string
	onRemove: () => void
}

function SelectChip({ text, onRemove }: SelectChipProps) {
	return (
		<div className='flex h-8 bg-dark100 border border-transparent rounded-md'>
			<div className='flex px-1 py-3 items-center'>
				<div className='flex font-[Heebo] text-sm leading-5 justify-center items-center'>
					{text}
				</div>
				<button
					type='button'
					className='flex items-center'
					onClick={() => onRemove()}
				>
					<ModalCloseIcon fill='#395E71' width='20px' height='20px' />
				</button>
			</div>
		</div>
	)
}

export default SelectChip
