import { useNameService } from './useNameService'

/** Table rows with the name-service profile of their wallet, loaded in one query. */
export const useRowsWithProfile = <Row>(
	rows: Row[],
	getAddress: (row: Row) => string,
) => {
	const profiles = useNameService(rows.map(getAddress))

	return rows.map((row, index) => ({ ...row, profile: profiles[index] }))
}
