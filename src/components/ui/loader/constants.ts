export const LOADER_KEYFRAMES = `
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

/** The moving boxes: their keyframes and where each one starts. */
export const LOADER_BOXES = [
	{ animationName: 'box1', initialTransform: 'translate(100%, 0)' },
	{ animationName: 'box2', initialTransform: 'translate(0, 100%)' },
	{ animationName: 'box3', initialTransform: 'translate(100%, 100%)' },
	{ animationName: 'box4', initialTransform: 'translate(200%, 0)' },
]

/** How far below the boxes their shadow lies, in box sizes. */
export const SHADOW_DISTANCE = 2

export const ANIMATION_DURATION_MS = 800

/** Sides of the box that can be seen. `distance` from its center is in box sizes. */
export const BOX_FACES = [
	{
		backgroundColor: '#6c90f0',
		rotation: '',
		distance: 0.5,
		position: { top: 0, left: 0 },
	},
	{
		backgroundColor: '#6b9cff',
		rotation: 'rotateY(90deg)',
		distance: 0.5,
		position: { right: 0 },
	},
	{
		backgroundColor: 'rgb(72, 112, 234)',
		rotation: 'rotateX(-90deg)',
		distance: 0.5,
		position: {},
	},
	// The shadow
	{
		backgroundColor: '#05151d',
		rotation: '',
		distance: -SHADOW_DISTANCE,
		position: { top: 0, left: 0 },
	},
]
