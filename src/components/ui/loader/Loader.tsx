import React from 'react'

export interface LoaderProps {
	size?: number
	duration?: number
	shadowDistanceMultiplier?: number
	loadingText?: string
}

const LOADER_KEYFRAMES = `
@keyframes box1 {
	0%, 50% { transform: translate(100%, 0); }
	100% { transform: translate(200%, 0); }
}
@keyframes box2 {
	0% { transform: translate(0, 100%); }
	50% { transform: translate(0, 0); }
	100% { transform: translate(100%, 0); }
}
@keyframes box3 {
	0%, 50% { transform: translate(100%, 100%); }
	100% { transform: translate(0, 100%); }
}
@keyframes box4 {
	0% { transform: translate(200%, 0); }
	50% { transform: translate(200%, 100%); }
	100% { transform: translate(100%, 100%); }
}
`

const BOX_FACE_CLASS =
	'absolute w-full h-full bg-[var(--background)] top-[var(--top)] right-[var(--right)] bottom-[var(--bottom)] left-[var(--left)] [transform:rotateY(var(--rotateY))_rotateX(var(--rotateX))_translateZ(var(--translateZ))]'

function LoaderBox({
	size,
	duration,
	shadowDistanceMultiplier,
	animationName,
	initialTransform,
}: {
	size: number
	duration: number
	shadowDistanceMultiplier: number
	animationName: string
	initialTransform: string
}) {
	const faceStyle = {
		'--background': '#6c90f0',
		'--top': 'auto',
		'--right': 'auto',
		'--bottom': 'auto',
		'--left': 'auto',
		'--translateZ': `${size / 2}px`,
		'--rotateY': '0deg',
		'--rotateX': '0deg',
	} as React.CSSProperties

	return (
		<div
			className='absolute top-0 left-0 [transform-style:preserve-3d]'
			style={{
				width: size,
				height: size,
				transform: initialTransform,
				animation: `${animationName} ${duration}ms linear infinite`,
			}}
		>
			<div
				className={BOX_FACE_CLASS}
				style={{ ...faceStyle, '--top': '0', '--left': '0' } as React.CSSProperties}
			/>
			<div
				className={BOX_FACE_CLASS}
				style={
					{
						...faceStyle,
						'--background': '#6b9cff',
						'--right': '0',
						'--rotateY': '90deg',
					} as React.CSSProperties
				}
			/>
			<div
				className={BOX_FACE_CLASS}
				style={
					{
						...faceStyle,
						'--background': 'rgb(72, 112, 234)',
						'--rotateX': '-90deg',
					} as React.CSSProperties
				}
			/>
			<div
				className={BOX_FACE_CLASS}
				style={
					{
						...faceStyle,
						'--background': '#05151d',
						'--top': '0',
						'--left': '0',
						'--translateZ': `${size * shadowDistanceMultiplier * -1}px`,
					} as React.CSSProperties
				}
			/>
		</div>
	)
}

function Loader({
	size = 32,
	duration = 800,
	shadowDistanceMultiplier = 2,
	loadingText = '',
}: LoaderProps) {
	return (
		<div className='flex flex-col items-center'>
			<style>{LOADER_KEYFRAMES}</style>
			<div
				className='relative [transform-style:preserve-3d] origin-center'
				style={{
					height: size * 2,
					width: size * 3,
					marginTop: size * 1.5 * -1,
					transform:
						'rotateX(60deg) rotateZ(45deg) rotateY(0deg) translateZ(0px)',
				}}
			>
				<LoaderBox
					size={size}
					duration={duration}
					shadowDistanceMultiplier={shadowDistanceMultiplier}
					animationName='box1'
					initialTransform='translate(100%, 0)'
				/>
				<LoaderBox
					size={size}
					duration={duration}
					shadowDistanceMultiplier={shadowDistanceMultiplier}
					animationName='box2'
					initialTransform='translate(0, 100%)'
				/>
				<LoaderBox
					size={size}
					duration={duration}
					shadowDistanceMultiplier={shadowDistanceMultiplier}
					animationName='box3'
					initialTransform='translate(100%, 100%)'
				/>
				<LoaderBox
					size={size}
					duration={duration}
					shadowDistanceMultiplier={shadowDistanceMultiplier}
					animationName='box4'
					initialTransform='translate(200%, 0)'
				/>
			</div>
			<div style={{ marginTop: size * shadowDistanceMultiplier }}>
				<div className="font-[Inter] not-italic font-normal text-base leading-6">
					{loadingText}
				</div>
			</div>
		</div>
	)
}

export default Loader
