import { withForwardRef } from 'hoc'
import { uniqueId } from 'lodash'
import React from 'react'
import { cn } from 'utils/cn'

interface GridSwitchProps extends React.InputHTMLAttributes<HTMLInputElement> {
	forwardedRef?: React.RefObject<HTMLInputElement>
}

const GridSwitch = (props: GridSwitchProps) => {
	const { checked, disabled, forwardedRef } = props
	const inputRef = React.useRef<HTMLInputElement>(null)

	const handleClick = () => inputRef?.current?.click()

	React.useImperativeHandle(
		forwardedRef,
		() => inputRef.current as HTMLInputElement
	)

	const renderBoxes = React.useCallback(
		(count: number, isChecked) =>
			Array.from({ length: count }).map(() => (
				<div
					key={uniqueId('boxes')}
					className={cn(
						'flex-1 rounded-[1.58px] w-full h-full',
						isChecked ? 'bg-white' : 'bg-dark100'
					)}
				/>
			)),
		[]
	)

	return (
		<div
			className={cn(
				'inline-flex',
				disabled ? 'cursor-not-allowed' : 'cursor-pointer'
			)}
			onClick={handleClick}
		>
			<input
				{...props}
				type='checkbox'
				ref={inputRef}
				className='h-0 m-0 opacity-0 p-0 absolute w-0 -z-[9999]'
			/>
			<div className='flex justify-start items-center px-[4.77px] py-[6.35px] box-border bg-dark200 border-[1.5px] border-dark500 shadow-[inset_0px_-0.984615px_0px_0.984615px_#0f3a51] rounded-[6.3px] hover:bg-dark400 active:bg-dark400 active:shadow-focus'>
				<div className='flex'>
					<div className='flex items-center justify-center w-[35px] h-[35px]'>
						<div className='grid grid-cols-[repeat(auto-fill,7.12px)] grid-rows-[repeat(auto-fill,7.12px)] gap-x-1 gap-y-1 max-w-[22.24px] max-h-[22.24px]'>
							{renderBoxes(4, false)}
						</div>
					</div>
					<div className='flex items-center justify-center w-[35px] h-[35px]'>
						<div className='grid grid-cols-[repeat(auto-fill,6.54px)] grid-rows-[repeat(auto-fill,6.54px)] gap-x-[1.31px] gap-y-[1.31px] max-w-[22.24px] max-h-[22.24px]'>
							{renderBoxes(9, false)}
						</div>
					</div>

					<div
						className={cn(
							'absolute w-[35px] h-[35px] bg-[#03273a] rounded-[6.3px] transition-[0.4s]',
							checked && 'translate-x-[34px]'
						)}
					>
						<div className='flex items-center justify-center w-[35px] h-[35px]'>
							{checked ? (
								<div className='grid grid-cols-[repeat(auto-fill,6.54px)] grid-rows-[repeat(auto-fill,6.54px)] gap-x-[1.31px] gap-y-[1.31px] max-w-[22.24px] max-h-[22.24px]'>
									{renderBoxes(9, true)}
								</div>
							) : (
								<div className='grid grid-cols-[repeat(auto-fill,7.12px)] grid-rows-[repeat(auto-fill,7.12px)] gap-x-1 gap-y-1 max-w-[22.24px] max-h-[22.24px]'>
									{renderBoxes(4, true)}
								</div>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

GridSwitch.defaultProps = {
	forwardedRef: undefined,
}

export default withForwardRef<HTMLInputElement, GridSwitchProps>(GridSwitch)
