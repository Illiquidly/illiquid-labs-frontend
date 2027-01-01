import Image from 'next/image'
import Link from 'next/link'

import logoImage from 'assets/images/logo.webp'
import { DASHBOARD } from 'constants/routes'

interface Props {
	/** Set in the header, where the logo is always in view. */
	isPriority?: boolean
}

export const Logo = ({ isPriority = false }: Props) => (
	<Link href={DASHBOARD} className='shrink-0 cursor-pointer'>
		<Image
			src={logoImage}
			width={161}
			height={36}
			alt='Illiquid Labs'
			priority={isPriority}
			className='block h-auto w-[127px] sm:w-[161px]'
		/>
	</Link>
)
