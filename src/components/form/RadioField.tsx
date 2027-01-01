import Image, { StaticImageData } from 'next/image'
import { useFormContext } from 'react-hook-form'

import { RadioGroup } from 'components/ui/RadioGroup'
import { useIsMobile } from 'hooks/react/useMediaQuery'

const PICTURE_SIZE = 122

interface RadioOption {
	value: string
	label: string
	/** Extra line under the label on mobile, where there are no pictures. */
	hint?: string
	picture: {
		src: StaticImageData
		subtitle?: string
	}
}

interface PictureRadioProps {
	name: string
	option: RadioOption
}

const PictureRadio = ({
	name,
	option: { value, label, picture },
}: PictureRadioProps) => {
	const { register } = useFormContext()

	return (
		<label className='relative flex flex-1 cursor-pointer flex-col items-center justify-center rounded-button border-2 border-secondary400 bg-dark100 py-11.5 text-center font-heebo transition-[background-color] duration-200 ease-in hover:bg-primary600'>
			<input
				type='radio'
				value={value}
				className='absolute inset-0 cursor-pointer opacity-0'
				{...register(name)}
			/>
			<Image
				src={picture.src}
				width={PICTURE_SIZE}
				height={PICTURE_SIZE}
				alt=''
				className='size-[122px] object-contain'
			/>
			<span className='my-[1.33em] px-3 pt-1 text-base font-medium leading-6 text-natural50'>
				{label}
			</span>
			{picture.subtitle && (
				<span className='my-3.5 px-3 py-1 text-sm leading-5 text-natural200'>
					{picture.subtitle}
				</span>
			)}
		</label>
	)
}

type HintedLabelProps = Pick<RadioOption, 'label' | 'hint'>

const HintedLabel = ({ label, hint }: HintedLabelProps) => (
	<span>
		{label}
		{hint && (
			<span className='block font-heebo text-[13px] leading-5 text-gray700 sm:hidden'>
				{hint}
			</span>
		)}
	</span>
)

interface Props {
	name: string
	options: RadioOption[]
}

/** Starts as large pictures to pick from, and turns into a row of radio buttons once picked. */
export const RadioField = ({ name, options }: Props) => {
	const { setValue, watch } = useFormContext()
	const isMobile = useIsMobile()
	const selectedValue = watch(name)

	if (!selectedValue && !isMobile) {
		return (
			<div className='flex gap-2'>
				{options.map(option => (
					<PictureRadio key={option.value} name={name} option={option} />
				))}
			</div>
		)
	}

	return (
		<div className='flex w-full flex-col gap-2 sm:flex-row'>
			<RadioGroup
				variant='card'
				name={name}
				value={selectedValue}
				onChange={value => setValue(name, value, { shouldValidate: true })}
				options={options.map(({ value, label, hint }) => ({
					value,
					label: <HintedLabel label={label} hint={hint} />,
				}))}
			/>
		</div>
	)
}
