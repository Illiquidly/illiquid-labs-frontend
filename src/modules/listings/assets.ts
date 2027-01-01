import { ListedAsset } from 'modules/blockchain/assetTypes'
import { NFT } from 'modules/nfts/types'

/** NFTs among a listing's assets, which can also hold coins. */
export const getNFTs = (assets: ListedAsset[] = []) =>
	assets.flatMap(({ cw721Coin }) => (cw721Coin ? [cw721Coin] : []))

/** Token ids are only unique per collection. */
export const getNFTKey = ({ collectionAddress, tokenId }: NFT) =>
	`${collectionAddress}_${tokenId}`

/** Coins among a listing's assets. */
export const getCoins = (assets: ListedAsset[] = []) =>
	assets.flatMap(({ coin }) => (coin ? [coin] : []))
