import { useQuery } from '@tanstack/react-query'

import { NO_WALLET } from 'modules/wallet/constants'
import { useNetworkName } from 'modules/wallet/useWallet'
import { mapWithConcurrency } from 'utils/js/mapWithConcurrency'
import { NameServiceContract, NameServiceProfile } from './nameServiceContract'
import { profileKeys } from './profileKeys'

const NAME_SERVICE_CONCURRENCY = 5

/** Names rarely change, and each one costs a contract query. */
const NAME_SERVICE_STALE_MS = 10 * 60 * 1000

const getProfiles = async (addresses: string[]) => {
	const { records } = await NameServiceContract.reverseRecords(addresses)

	return mapWithConcurrency(
		records,
		async ({ record }) => {
			if (!record?.tokenId) {
				return undefined
			}

			return NameServiceContract.getProfile(record.tokenId)
		},
		NAME_SERVICE_CONCURRENCY,
	)
}

/** Name-service profiles of wallet addresses, in the same order. Unnamed wallets are `undefined`. */
export function useNameService(
	addresses: (string | undefined)[],
): (NameServiceProfile | undefined)[] {
	const networkName = useNetworkName()
	const knownAddresses = addresses.filter(
		(address): address is string => Boolean(address) && address !== NO_WALLET,
	)
	const uniqueAddresses = [...new Set(knownAddresses)]

	const { data: profiles } = useQuery({
		queryKey: profileKeys.list(networkName, uniqueAddresses),
		queryFn: () => getProfiles(uniqueAddresses),
		enabled: uniqueAddresses.length > 0,
		staleTime: NAME_SERVICE_STALE_MS,
	})

	return addresses.map(address =>
		address ? profiles?.[uniqueAddresses.indexOf(address)] : undefined,
	)
}
