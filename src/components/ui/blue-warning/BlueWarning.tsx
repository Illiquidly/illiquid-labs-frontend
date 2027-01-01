import React from 'react'
import { cn } from 'utils/cn'
import { SxStyleObject, useSx } from '../sx'

export interface BlueWarningProps extends React.HTMLAttributes<HTMLDivElement> {
	sx?: SxStyleObject
}

const BlueWarning = React.forwardRef<HTMLDivElement, BlueWarningProps>(
	({ className, sx, style, children, ...props }, ref) => {
		const sxProps = useSx(sx)

		return (
			<>
				{sxProps.styleTag}
				<div
					ref={ref}
					className={cn(
						'flex bg-[rgba(45,115,255,0.4)] rounded-button py-2 px-0 justify-center text-center border-[1.62px] border-primary200 items-center text-primary200 text-base leading-[32.37px] font-medium',
						className,
						sxProps.className
					)}
					style={style}
					{...props}
				>
					{children}
				</div>
			</>
		)
	}
)

BlueWarning.displayName = 'BlueWarning'

export default BlueWarning
