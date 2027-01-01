import {
	ANIMATION_DURATION_MS,
	BOX_FACES,
	LOADER_BOXES,
	LOADER_KEYFRAMES,
	SHADOW_DISTANCE,
} from './constants'

interface LoaderBoxProps {
	size: number
	animationName: string
	initialTransform: string
}

const LoaderBox = ({
	size,
	animationName,
	initialTransform,
}: LoaderBoxProps) => (
	<div
		className='absolute top-0 left-0 [transform-style:preserve-3d]'
		style={{
			width: size,
			height: size,
			transform: initialTransform,
			animation: `${animationName} ${ANIMATION_DURATION_MS}ms linear infinite`,
		}}
	>
		{BOX_FACES.map(({ backgroundColor, rotation, distance, position }) => (
			<div
				key={backgroundColor}
				className='absolute w-full h-full'
				style={{
					...position,
					backgroundColor,
					transform: `${rotation} translateZ(${size * distance}px)`,
				}}
			/>
		))}
	</div>
)

interface Props {
	/** Edge length of a box in pixels. */
	size?: number
	loadingText?: string
}

export const Loader = ({ size = 32, loadingText = '' }: Props) => (
	<div role='status' className='flex flex-col items-center'>
		<style>{LOADER_KEYFRAMES}</style>
		<div
			className='relative [transform-style:preserve-3d] origin-center'
			style={{
				height: size * 2,
				width: size * 3,
				marginTop: size * -1.5,
				transform: 'rotateX(60deg) rotateZ(45deg) rotateY(0deg) translateZ(0px)',
			}}
		>
			{LOADER_BOXES.map(({ animationName, initialTransform }) => (
				<LoaderBox
					key={animationName}
					size={size}
					animationName={animationName}
					initialTransform={initialTransform}
				/>
			))}
		</div>
		<div style={{ marginTop: size * SHADOW_DISTANCE }}>
			<div className='font-body font-normal text-base leading-6'>
				{loadingText}
			</div>
		</div>
	</div>
)
