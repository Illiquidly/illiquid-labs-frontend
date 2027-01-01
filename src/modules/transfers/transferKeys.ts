export const transferKeys = {
	all: ['transfers'] as const,
	list: (params: object) => [...transferKeys.all, params] as const,
}
