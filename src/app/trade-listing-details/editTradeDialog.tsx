import { openEditDialog } from 'modules/listings/details/openEditDialog'
import { Trade } from 'modules/trades/api/tradesService'
import { TradeDetailsStepSchema } from 'modules/trades/tradeSchema'
import { TradeWishFields } from 'modules/trades/TradeWishFields'
import { getEditableTrade } from './utils/getEditableTrade'

/** Import this file lazily: viewing a trade doesn't need the form. */
export const openEditTradeDialog = (trade: Trade) =>
	openEditDialog({
		schema: TradeDetailsStepSchema,
		defaultValues: getEditableTrade(trade),
		children: <TradeWishFields />,
	})
