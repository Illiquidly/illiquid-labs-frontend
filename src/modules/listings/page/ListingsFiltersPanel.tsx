import { Accordion } from 'components/ui/Accordion'
import { CheckboxCard } from 'components/ui/CheckboxCard'
import { MultiSelectList } from 'components/ui/multi-select/MultiSelectList'
import { FiltersProps } from './types'
import { useFilterFields } from './useFilterFields'

/** Filters column next to the listings. Applies every change right away. */
export const ListingsFiltersPanel = <Flag extends string>(
	props: FiltersProps<Flag>,
) => {
	const { selectFields, flagFields } = useFilterFields(props)

	return (
		<div className='hidden min-w-[308px] flex-1 flex-col md:flex'>
			{selectFields.map(field => (
				<div key={field.key} className='mb-2'>
					<Accordion icon={field.icon} title={field.title}>
						<MultiSelectList
							title={field.optionsTitle}
							placeholder={field.placeholder}
							value={field.value}
							onChange={field.onChange}
							options={field.options}
						/>
					</Accordion>
				</div>
			))}

			{flagFields.map(({ flag, label, isChecked, onChange }) => (
				<div key={flag} className='mb-2'>
					<CheckboxCard
						variant='medium'
						title={label}
						checked={isChecked}
						onChange={event => onChange(event.target.checked)}
					/>
				</div>
			))}
		</div>
	)
}
