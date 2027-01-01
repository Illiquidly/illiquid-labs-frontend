import React from 'react'
import { useTranslation } from 'next-i18next/pages'

import { OverflowTip, Tooltip } from 'components/ui'
import {
	StatusIconContainer,
	Title,
	Subtitle,
} from 'components/trade-listing-details'

import { VerifiedIcon } from 'assets/icons/16pt'
import TradeIcon from 'assets/icons/mixed/components/TradeIcon'

function DescriptionRow({ name, isPrivate, collectionName, verified }) {
	const { t } = useTranslation()
	return (
		<div className='mt-3 flex flex-1 flex-col'>
			<div className='flex flex-1'>
				<div className='flex flex-1'>
					<OverflowTip>
						<Title>{name}</Title>
					</OverflowTip>
				</div>
				<div className='flex items-center gap-1'>
					{isPrivate && (
						<Tooltip overlay={<div>{t('common:private-trade')}</div>}>
							<StatusIconContainer>
								<TradeIcon />
							</StatusIconContainer>
						</Tooltip>
					)}
				</div>
			</div>
			<div className='flex'>
				<OverflowTip>
					<Subtitle>{collectionName}</Subtitle>
				</OverflowTip>
				{verified && (
					<div className='ml-1 mt-1.5'>
						<VerifiedIcon width='17.27px' height='17.27px' />
					</div>
				)}
			</div>
		</div>
	)
}

export default DescriptionRow
