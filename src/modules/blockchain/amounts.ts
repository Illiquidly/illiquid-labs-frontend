const BASE_UNITS_PER_TOKEN = 10 ** 6

/** 1.5 (luna) → "1500000" (uluna). */
export const toBaseUnits = (amount?: number | string) =>
	String(Math.floor(Number(amount ?? 0) * BASE_UNITS_PER_TOKEN))

/** 1500000 (uluna) → 1.5 (luna). */
export const fromBaseUnits = (amount: number | string) =>
	Number(amount) / BASE_UNITS_PER_TOKEN
