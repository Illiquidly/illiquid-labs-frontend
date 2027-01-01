# Illiquid Labs Frontend

Illiquid Labs Frontend is UI for website https://www.illiquidlabs.io/ written in NextJS framework.

## Installation

Use the yarn package manager [yarn](https://yarnpkg.com/) to node modules.

```bash
# install node modules
yarn
# install husky
yarn husky install
```

## Usage

```bash
# for starting starting project
yarn run dev
# for building project
yarn run build
```

## Settings

Environment variables, read when the site is built. All are optional.

| Variable | Default |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | `https://api.illiquidlabs.io/` |
| `NEXT_PUBLIC_MAINNET_LCD_URL` | `https://terra-rest.publicnode.com` |
| `NEXT_PUBLIC_TESTNET_LCD_URL` | `https://terra-testnet-api.polkachu.com` |

## Additional Requirement

[Terra Station Wallet Chrome Extension](https://chrome.google.com/webstore/detail/terra-station-wallet/aiifbnbfobpmeekipheeijimdpnlpgpp)

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

[MIT](https://choosealicense.com/licenses/mit/)
